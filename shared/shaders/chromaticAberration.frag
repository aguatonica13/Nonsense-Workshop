#pragma header

// 0.0 = off, 1.0 = full split.
uniform float strength;

void main()
{
    vec2 uv = openfl_TextureCoordv;

    // Nothing to do at the end of the flash: one cheap read, no split.
    if (strength <= 0.002)
    {
        gl_FragColor = flixel_texture2D(bitmap, uv);
        return;
    }

    vec2 dir = uv - vec2(0.5);

    // The split is a little stronger near the screen edge, like a real lens.
    float edge = 0.35 + dot(dir, dir) * 1.3;
    vec2 shift = dir * strength * 0.02 * edge;

    // Two reads only: red from the right, blue from the left, green from both.
    vec4 a = flixel_texture2D(bitmap, uv + shift);
    vec4 b = flixel_texture2D(bitmap, uv - shift);

    gl_FragColor = vec4(a.r, (a.g + b.g) * 0.5, b.b, a.a);
}
