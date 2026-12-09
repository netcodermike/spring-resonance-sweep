# Spring Resonance Sweep

Explore the amplitude response of a driven, damped oscillator and adjust natural frequency and damping.

[Open the browser app](https://surfingcoder.com/apps/spring-resonance-sweep/)

![Running app](docs/demo.webp)

The steady-state response of a linear spring and mass is normalized to its static displacement. The amplitude ratio is 1/√((1 − r²)² + (2ζr)²), with frequency ratio r and damping ratio ζ. The plot describes sinusoidal forcing after the transient has decayed.

[Model reference](https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations)

Switch **Chart metric** to **Phase lag** to plot lag across the frequency sweep. The violet marker identifies the 90° lag at the natural frequency. The numeric amplification and phase at the selected drive stay visible in both views.

## Run and verify

From this directory, start the static server with `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/).
Run `node --test` with Node.js 22 or later to check the numerical model.
