# App Store asset specs

Checked against App Store Connect and developer.apple.com in December 2026. The upload area in App Store Connect lists the sizes it accepts for each slot; if it disagrees with this file, the page wins.

Sources:
- https://developer.apple.com/app-store/asset-best-practices/
- https://developer.apple.com/help/app-store-connect/reference/app-information/creative-assets-specifications
- https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications
- https://developer.apple.com/help/app-store-connect/reference/app-information/app-preview-specifications

## Creative assets (iOS 27 and later)

Shown on the product page, in search results and when featured. Images: PNG (search also JPEG), no alpha.

| Placement | Ratio | Image size | Art safe area (w×h at x,y) |
|---|---|---|---|
| Product page header | 21:9 | 3840×1646 | 1646×661 at 1097,493 |
| Search results | 3:2 | 1920×1280 to 3840×2560 | max 2168×1030 at 836,765 (at 3840×2560) |
| Universal (header + search + featuring) | 16:9 | 5244×2950 | 1402×962 at 1921,660 |
| In-App Event card | 16:9 | 1920×1080 to 3840×2160 | — |
| In-App Event details | 9:16 | 1080×1920 to 2160×3840 | — |

Video for header and search results: same ratio and sizes, 30 or 60 fps, 5–30 s, `.mov` `.m4v` `.mp4`. Muted by default (search results can't be unmuted). Loops forever.

If no search results asset is set, In-App Events, app previews and screenshots appear instead.

## Screenshots

Up to 10 per device slot and locale. PNG or JPEG, no alpha. Smaller devices scale down from the larger set unless you add their own.

| Slot in App Store Connect | Portrait sizes |
|---|---|
| iPhone with Dynamic Island, medium (6.1"/6.3") — **required** | 1179×2556, 1206×2622 |
| iPhone with Dynamic Island, large (6.7"/6.9") | 1290×2796, 1320×2868 |
| iPhone Duo | 1398×2034, 2007×2853 |
| Apple Watch (required for apps with a watch app) | 410×502, 416×496, 422×514 and others listed in the slot |
| iPad 13" (only if the app supports iPad) | 2064×2752 |

Up to three screenshots can show in search results, depending on orientation.

## App previews

Up to 3 per slot. 15–30 s, real UI. iPhone portrait 886×1920 (and landscape 1920×886) for the medium Dynamic Island slot; check the slot for others.

## Text limits

| Field | Limit |
|---|---|
| Name | 30 |
| Subtitle | 30 |
| Promotional text | 170 (editable without a new build) |
| Description | 4000 |
| Keywords | 100 bytes, comma separated |
| Review notes | 4000 |

## Not allowed in assets

Prices or discounts, URLs, copyright symbols, unverifiable claims, Apple recognitions (Editor's Choice, App of the Day, Apple Design Award), other platforms or stores, content above a 4+ rating.
