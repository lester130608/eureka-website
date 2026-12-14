# Cartoon tools

Scripts Claude used on 2026-11-30 to split the home illustration and to rig the first character for Rive.
They ran in Claude's own workspace (Python 3 with svgelements, cairosvg, opencv, shapely, triangle, Pillow) and
expect this layout: `src/home-children.svg`, `work/` (these scripts), `out/` (the split pieces).

Splitting the illustration
- `parse.py`     reads every path of `home-children.svg` in document order
- `rbbox.py`     measures each path's bounding box by rendering it
- `assign.py`    assigns each path to one of the 29 pieces (regions are hand-drawn boxes in SVG units)
- `export.py`    writes one SVG per piece plus `pieces.json` (original position of each piece)
- `build_demo.py` + `demo_template.html`  build the CSS/JS animation demo page

Rigging a character for Rive (image mesh + bones)
- `rig.py`       outline, triangles and weights for `boy-brush.png`, plus a simulator that deforms the
                 image with the same bones and weights (used to check poses without running Rive)
- `write_rml.py` writes the mesh, skin, bones and Idle animation into `scene.rml` (run once; edit the RML by hand after)
- `gif.py`       renders the Idle loop from the simulator as a GIF

Joint positions for the boy with the brush, in SVG units of the original illustration:
hips (932,286), neck (918,213), head top (912,140), left shoulder (868,206), left hand (806,124),
right shoulder (985,214), right hand (1012,286). The PNG is the piece rendered at 2x (466x786).
