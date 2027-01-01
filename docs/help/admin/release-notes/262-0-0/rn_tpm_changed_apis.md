---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 031ed72f07b244c765a3423e42019ffc61a72aa9e85043b3356dcbef05777412
title: Changed APIs in Trade Promotion Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tpm_changed_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_changed_apis.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c4da3acdc7b4d82a10060df88dba5e8fab2d370a66a8742d58826d837c62bfd
description: Do more with the changed APIs in version 67.0 and later.
products:
  - Cross Cloud
release: "262"
---
# Changed APIs in Trade Promotion Management

Do more with the changed APIs in version 67.0 and later.

## Use External IDs in Promotion and Tactic Volume APIs

The promotion and tactic volume APIs now support Salesforce IDs and external IDs for the promotion and tactic fields. These promotion and tactic volume APIs are enhanced to support two types of identifiers.

- Send Promotion or Tactic Specific Actuals (volumes) of type decimal on a weekly basis for a registered transaction—/api/v67.0/volumes/promotions/daily/date/decimal
- Send Promotion or Tactic Specific Actuals (volumes) of type decimal on a daily basis for a registered transaction—/api/v67.0/volumes/promotions/weeks/date/decimal
- Send Promotion or Tactic Specific Actuals (volumes) on weekly level with type decimal values for a registered transaction—/api/v67.0/volumes/promotions/weeks/week/decimal
- Delete Promotion or Tactic Actual Data on a Weekly Basis—/api/v67.0/volumes/promotions/daily/{measure}
- Delete Promotion or Tactic Actual Data in Bulk on a Weekly Basis—/api/v67.0/volumes/promotions/daily/bulk/{measure}
- Delete Promotion or Tactic Actual Data in Bulk on a Daily Basis—/api/v67.0/volumes/promotions/week/{measure}
- Delete Promotion or Tactic Actual Data on a Daily Basis—/api/v67.0/volumes/promotions/week/bulk/{measure}

#### See Also

- [Send Promotion or Tactic Specific Actuals (volumes) of type decimal on a weekly basis for a registered transaction](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Send%2BPromotion%2Bor%2BTactic%2BSpecific%2BActuals%2B\(volumes\)%2Bof%2Btype%2Bdecimal%2Bon%2Ba%2Bweekly%2Bbasis%2Bfor%2Ba%2Bregistered%2Btransaction)
- [Send Promotion or Tactic Specific Actuals (volumes) of type decimal on a daily basis for a registered transaction](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Send%2BPromotion%2Bor%2BTactic%2BSpecific%2BActuals%2B\(volumes\)%2Bof%2Btype%2Bdecimal%2Bon%2Ba%2Bdaily%2Bbasis%2Bfor%2Ba%2Bregistered%2Btransaction)
- [Send Promotion or Tactic Specific Actuals (volumes) on weekly level with type decimal values for a registered transaction](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Send%2BPromotion%2Bor%2BTactic%2BSpecific%2BActuals%2B\(volumes\)%2Bon%2Bweekly%2Blevel%2Bwith%2Btype%2Bdecimal%2Bvalues%2Bfor%2Ba%2Bregistered%2Btransaction)
- [Delete Promotion or Tactic Actual Data on a Weekly Basis](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Delete%2BPromotion%2Bor%2BTactic%2BActual%2BData%2Bon%2Ba%2BWeekly%2BBasis)
- [Delete Promotion or Tactic Actual Data in Bulk on a Weekly Basis](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Delete%2BPromotion%2Bor%2BTactic%2BActual%2BData%2Bin%2BBulk%2Bon%2Ba%2BWeekly%2BBasis)
- [Delete Promotion or Tactic Actual Data in Bulk on a Daily Basis](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Delete%2BPromotion%2Bor%2BTactic%2BActual%2BData%2Bin%2BBulk%2Bon%2Ba%2BDaily%2BBasis)
- [Delete Promotion or Tactic Actual Data on a Daily Basis](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Delete%2BPromotion%2Bor%2BTactic%2BActual%2BData%2Bon%2Ba%2BDaily%2BBasis)