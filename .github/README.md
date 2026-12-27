# ELSEVANE · App privacy policies and ecommerce CSV examples

**Privacy and support** · [SkuReroute](https://thegreatestcat555.github.io/elsevane-app-policies/) · [PartsLoom](https://thegreatestcat555.github.io/elsevane-app-policies/partsloom/) · [FBA Resolution Audit](https://thegreatestcat555.github.io/elsevane-app-policies/fba-resolution-audit/) · [Delivery Game](https://thegreatestcat555.github.io/elsevane-app-policies/delivery-game/) · [MakeupTrace](https://thegreatestcat555.github.io/elsevane-app-policies/beauty-ar/)

## WooCommerce to Shopify · Four matching SKUs, one redirect

A shop has two product pages with two colours each. All four variant SKUs match after migration. Should both original URLs be redirected automatically?

[Old WooCommerce CSV](../guides/woocommerce-to-shopify-redirects/variants-woo.csv) · [New Shopify CSV](../guides/woocommerce-to-shopify-redirects/variants-shopify.csv) · [Expected CSV](../guides/woocommerce-to-shopify-redirects/variants-expected.csv)

| Old URL | Variant SKUs | Distinct Shopify handles | Expected decision |
| --- | --- | --- | --- |
| `/product/cap/` | CAP-R, CAP-B | cotton-cap | Export one row to `/products/cotton-cap` |
| `/product/tee/` | TEE-R, TEE-B | tee-red, tee-blue | Hold for review. One old URL cannot select a colour. |

**Try breaking the match.** Remove the blue T-shirt from a copy of the Shopify CSV. The remaining handle looks unique, but one original variant is missing. The expected export stays the same. Group rows by the parent product and check variant coverage before counting handles.

[Run the exercise and compare the result in SkuReroute](https://thegreatestcat555.github.io/elsevane-app-policies/guides/woocommerce-to-shopify-redirects/?via=githubcsv#variants)

## Two more CSV checks for online sellers

| Test | Expected result |
| --- | --- |
| [Amazon FBA shipment reconciliation](https://thegreatestcat555.github.io/elsevane-app-policies/guides/fba-shipment-reconciliation/?via=githubcsv#practice) · Two shipments share an FNSKU. Only one has a linked reimbursement. | Three units still need review. Remove the link and five need review. A gap alone does not establish eligibility for a claim. |
| [Kit picking after a cancellation](https://thegreatestcat555.github.io/elsevane-app-policies/guides/kit-component-picking-list/?via=githubcsv#practice) · Orders of 5, 7 and 2 kits. The last order was cancelled. | Pick 36 rings, 24 clasps and 12 boxes for the two remaining orders. |

All files use fictional data. Work in a spreadsheet or a separate practice project. Keep these examples out of live stores. Never post customer files or credentials here.

ELSEVANE develops the apps linked in the guides. You can complete every example without installing or buying anything. The apps offer optional one-time Pro purchases.
