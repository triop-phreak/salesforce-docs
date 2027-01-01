---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cac90093b0ac452b45b4dfe2cf6dda16abf91607ff163846fb5cfd29ea0a152
title: Which Revenue Cloud Product Am I Using?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_which_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_which_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7f53967105d09bf9e846eea07dee94016e19421a7254f58c0a2fb3ca17defab
description: Learn the differences between Revenue Cloud, Salesforce CPQ, and Industries CPQ, and find out which one you're using in Salesforce.
products:
  - Revenue Cloud
release: "264"
---
# Which Revenue Cloud Product Am I Using?

Learn the differences between Revenue Cloud, Salesforce CPQ, and Industries CPQ, and find out which one you're using in Salesforce.

Revenue Cloud is the current revenue management product from Salesforce. It's where all new development happens, aligned with an API-first, agent-powered product strategy.

However, this wasn't always the case. As recently as 2025, Salesforce offered three revenue management products:

  
| Product Name | Other Names | Architecture |
| --- | --- | --- |
| Salesforce CPQ | Revenue Cloud, SteelBrick | Managed package |
| Industries CPQ | CME managed package, Vlocity | Managed package |
| Revenue Cloud | Revenue Cloud, Revenue Cloud Advanced (RCA), Revenue Lifecycle Management (RLM) | Salesforce Platform |

As business models shifted toward subscriptions, consumption-based pricing, and self-service portals, the limitations of managed packages became apparent. Customers needed a quoting and revenue engine that processes massive volumes of data, integrates with ERPs, and serves pricing to omnichannel environments (such as B2B Commerce or partner portals) via APIs. Updating the old managed package architecture to meet these demands wasn't technically feasible or strategically aligned.

Salesforce built Revenue Cloud from the ground up. Instead of a managed package, it's built directly on the Salesforce Platform. It uses standard objects, an API-first approach, and a composable architecture. Instead of relying on a single, rigid quoting system, businesses call upon independent pricing, product catalog, and configuration engines from anywhere. A sales rep building a quote and a customer checking out on a self-service website use the same underlying engines.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Looking for the managed package documentation? See [Salesforce CPQ](https://help.salesforce.com/s/articleView?id=sales.cpq_master.htm&type=5&language=en_US) or [Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_industries_configure__price__quote__cpq_.htm&type=5&language=en_US).

## Identify Your Revenue Management Product

If you aren't sure which product your team uses, try these checks.

## Check Installed Packages (Admins)

If you have admin privileges, check the system setup directly. In Setup, search for **Installed Packages**, and then look for these indicators.

 
| What You See | Product |
| --- | --- |
| A package named Salesforce CPQ (namespace: SBQQ) | Salesforce CPQ |
| A package named Vlocity CMT, Vlocity Insurance, or Vlocity Public Sector (namespace: vlocity\_cmt, vlocity\_ins, or vlocity\_ps) | Industries CPQ |
| No CPQ managed package installed. To confirm that you have Revenue Cloud, go to Setup and look for the Revenue Cloud User permission set license. | Likely Revenue Cloud |

## Check the User Interface

If you don't have access to Setup, look at the interface you use to build or edit quotes.

 
| What You See | Product |
| --- | --- |
| A Quote Line Editor with buttons such as Add Products, Calculate, and Save. Quotes appear as records under a CPQ Quotes tab or related list. Field API names start with SBQQ\_\_. | Salesforce CPQ |
| A cart-based experience with products added to a shopping-cart-style interface. You see a Vlocity label in the App Launcher. | Industries CPQ |
| A Transaction Line Editor on standard Quote or Order records. You add products with a Browse Catalog or Product Discovery action and manage products with the Product Catalog Management app. | Revenue Cloud |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Still not sure? Ask your Salesforce admin or contact Salesforce Support for help.

## Frequently Asked Questions

Is Revenue Cloud the same as Salesforce CPQ?

No. Revenue Cloud is a separate product built on the Salesforce Platform. It's the successor to Salesforce CPQ, not an update to it.

Are Industries CPQ and Salesforce CPQ the same thing?

No. Both are managed packages, but they come from two separate Salesforce acquisitions and are entirely separate products.

Is Revenue Cloud the same as Revenue Cloud Advanced (RCA) or Revenue Lifecycle Management (RLM)?

Yes. Revenue Cloud was originally called Revenue Lifecycle Management and has also been called Revenue Cloud Advanced. The product is the same regardless of which name you encounter.

Can I upgrade from Salesforce CPQ to Revenue Cloud?

No. Revenue Cloud isn't an upgrade or patch to Salesforce CPQ. It's a separate product with a different architecture. Moving from Salesforce CPQ to Revenue Cloud requires a full re-implementation. See [Migrate to Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_data_migration.htm&type=5&language=en_US).

Do I need Salesforce CPQ to use Industries CPQ?

No. Salesforce CPQ and Industries CPQ are entirely separate products from separate acquisitions. Neither one requires or depends on the other.

Is Industries CPQ a standalone product?

No. Industries CPQ ships as part of industry-specific clouds such as Communications Cloud, Media Cloud, and Energy and Utilities Cloud.

Why does Salesforce have three CPQ products?

Each product came from a different path. Salesforce CPQ came from the SteelBrick acquisition in 2015. Industries CPQ came from the Vlocity acquisition in 2020. Revenue Cloud was built on the Salesforce Platform to replace both legacy products with a single, native solution.