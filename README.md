# Real Car Configurator

A dependency-free configurator featuring four real production vehicles: the 2026 Ford Mustang GT Premium, 2025 BMW M3 Competition xDrive, 2025 Porsche 911 Carrera Coupe, and 2025 Tesla Model 3 Performance.

The reference view displays creator-attributed Sketchfab renders under their listed Creative Commons licenses. These are independent model renders and may not match the selected model year or trim. Switch to the interactive 360-degree preview to see visual paint, wheel, body, interior, and performance changes; it is a stylized preview, not a manufacturer CAD model. Upgrade prices are estimates and do not guarantee availability, fitment, or factory compatibility. Use the manufacturer links in the configurator to verify vehicle specifications and current factory options.

## Run locally

From the project directory, start a local web server:

```powershell
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser. No package installation or build step is required.

Drag the car in the 360-degree edit preview to rotate it, and use the tilt and zoom controls to inspect it. Save a build to this browser or share a link to it.
