# Website Update Kaise Karein

## Naya note jodna
1. PDF ko `notes/` folder me upload karein.
2. `assets/data.js` ke `DN_NOTES` me naya object jodein:
   classId, title, chapter, desc, video link, pdf path, tags.
3. YouTube Short ke description me website ka link lagayein:
   https://devanshubps599.github.io/devanshu-notes/#notes

## Naya video jodna
`assets/data.js` ke `DN_VIDEOS` me title, url aur thumbnail jodein.
Thumbnail URL pattern: https://i.ytimg.com/vi/VIDEO_ID/hqdefault.jpg

## Affiliate link jodna
`assets/data.js` ke `DN_RESOURCES` me us card ka `url` bhar dein.

## AdSense chalu karna
Approval ke baad `assets/config.js` me `adsensePublisherId` daal dein.

## GitHub Pages live karna
Repository Settings -> Pages -> Source: Deploy from a branch ->
Branch: main, Folder: / (root) -> Save.
Website milegi: https://devanshubps599.github.io/devanshu-notes/
