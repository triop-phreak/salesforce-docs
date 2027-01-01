---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5273ae5047b2a720714598f6b04018467236b2edc3947ff388ebde0f1255ad1d
title: Remove Non-Public Fields from Record Data in Aura Action Responses (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lc_rus_remove_nonpublic_fields_ru.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_rus_remove_nonpublic_fields_ru.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34d01fad1a3704b37166283dc8cb454a8e862b3d8abeb0b914daa59adc506bec
description: To improve security, Salesforce is removing non-public system fields from record data returned in Aura action responses. This update filters out internal system fields that aren’t part of the public Salesforce API. Review your Lightning components that process standard and custom object data to avoid JavaScript errors or missing data. Use only API-supported fields in your components to make sure that your data appears correctly. This update was first available in Summer ’26 and is enforced in Spring ’27.
products:
  - Cross Cloud
release: "264"
---
# Remove Non-Public Fields from Record Data in Aura Action Responses (Release Update)

To improve security, Salesforce is removing non-public system fields from record data returned in Aura action responses. This update filters out internal system fields that aren’t part of the public Salesforce API. Review your Lightning components that process standard and custom object data to avoid JavaScript errors or missing data. Use only API-supported fields in your components to make sure that your data appears correctly. This update was first available in Summer ’26 and is enforced in Spring ’27.

**Where:** This change applies to Lightning Experience in all editions.

**When:** Salesforce enforces this update in Spring ’27. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and click the **Maintenance** tab.

**Why:** When Aura actions return records, fields that aren’t available through the Salesforce API for your org are removed from the response. These include fields reserved for internal Salesforce use and fields tied to features that aren’t enabled in your org. Documented system fields (such as Id, CreatedDate, and LastModifiedById) and all custom fields are still returned. If a field appears in the object’s `describe` for your org, it isn’t affected.

If your Lightning components use internal system fields from record data returned by Aura actions, those fields are no longer available after this update is enforced. Affected components may show missing data or encounter JavaScript errors.

**How:** Review your Lightning components that process record data to ensure that they use only supported, publicly documented fields. Enable the release update in a sandbox environment and test all Lightning components and pages that process record data. If you encounter errors, update affected components to remove references to non-public system fields and use only API-supported fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This release update was previously named “Remove Non-Public Fields from Custom Object Data in Aura Action Responses.” We’ve changed the name to reflect that the release update applies to non-public fields in both custom objects and standard objects.