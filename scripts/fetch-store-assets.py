"""Download the public artwork used by this site's verified Google Play listings."""
import json
from io import BytesIO
from pathlib import Path
from urllib.request import Request, urlopen

from PIL import Image

ASSETS = {
    "fidget-icon.webp": "https://play-lh.googleusercontent.com/fayhSgWWchPn3dkn1BUqr1OutmkM7XECzh_cVU2vtTkuvoP87ytdjMtSiqmcHPI_ZaV67Z_D-b-qp74aqyjEVdY=w240-h480-rw",
    "fidget-preview.webp": "https://play-lh.googleusercontent.com/hH3_1U1P6lcixH_OwPkPC9BuUcoXkaXaopYzxeTssoU04xPt_dXMXoLD9LfiWlupZaOVFNmFY5mJAkca_WU47w=w600-h1067-rw",
    "emulator-icon.webp": "https://play-lh.googleusercontent.com/Bqa1LVs2p7Uymn-sugENahtOURgSTqX5-ol6yCTHOS_nvIyRs1MSdnhpTNWiOUyNzcG_rcpxB3j6fZJuHwF-3A=w240-h480-rw",
    "emulator-preview.webp": "https://play-lh.googleusercontent.com/935E9iiRqWSP6zCrPx8W2iXCi6iGltIVgsaNGMMJqeLlHUzkmyId_aUrMGzXt33pNHJF1eiUBUFPD9XeQ5FW3mQ=w600-h1067-rw",
}

if __name__ == "__main__":
    target = Path(__file__).resolve().parents[1] / "public" / "assets"
    target.mkdir(parents=True, exist_ok=True)
    for name, url in ASSETS.items():
        raw = urlopen(Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=30).read()
        artwork = Image.open(BytesIO(raw)).convert("RGB")
        artwork.save(target / name, "WEBP", quality=86, method=6)
        print(json.dumps({"asset": name, "size": artwork.size, "bytes": (target / name).stat().st_size}))
