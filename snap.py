import os, sys
sys.path.insert(0, r"C:\Users\Hi\AppData\Local\Doubao\User Data\Default\.doubao\agent_mode\workspace\.skills\html\scripts")
from shot import open_page

target = os.path.abspath(sys.argv[1])
shots = sys.argv[2:]

with open_page(target, width=1440, height=860) as pg:
    pg.wait_for_timeout(2200)
    pg.screenshot(path=shots[0])
    for i, out in enumerate(shots[1:]):
        # stop indices to inspect
        idx = [3, 9, 13, 19, 20, 22, 27][i]
        pg.evaluate(f"go({idx}, true)")
        pg.wait_for_timeout(450)
        pg.screenshot(path=out)
    print("errors:", pg.errors)
