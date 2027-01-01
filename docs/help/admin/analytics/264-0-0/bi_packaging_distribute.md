---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d190078a421ad0b55a4855b02ca58ee01a180600b4f2594a06ac372683393335
title: Distribute CRM Analytics Assets Through AppExchange
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_packaging_distribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_packaging_distribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e8d7a3109f129295d0ab51bf2fb66fa170f66c4fd5593d1d7a3d28fe2373f60
description: Once your managed package is certified through our security review, you can make it available to your customers by uploading it to AppExchange. You can specify your package release type, control major and minor version numbers, and specify licensing options through the Licensing Management Application.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Distribute CRM Analytics Assets Through AppExchange

Once your managed package is certified through our security review, you can make it available to your customers by uploading it to AppExchange. You can specify your package release type, control major and minor version numbers, and specify licensing options through the Licensing Management Application.

To distribute a CRM Analytics managed package:

1. Submit your package for a security review.
    
    Before a package can be listed on AppExchange, it must meet established standards. Since packages containing CRM Analytics assets can potentially contain standard Salesforce objects too, they are subject to the same [security requirements](https://partners.salesforce.com/s/education/appvendors/Security_Review) as all other AppExchange listings.
2. When your package is ready, click **Upload**, then fill in the required information.
3. Add version specifics, including the name (usually a description and date) and the version number.
4. Choose the release type—Managed - Beta or Managed - Released—and an appropriate version number.
    
    The Managed - Beta type is for testing, usually with a subset of customers, and allows changes that the Managed - Released type does not.
5. Add a description for your AppExchange listing.
6. Optionally, add URLs for release notes and instructions, a password (if you wish to keep the package private), and any other objects required.
7. Click **Upload**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Deployment requires Salesforce admin permissions.

Use the AppExchange and the [Manage Licenses for Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-intro.html) to manage user-based licenses. You can request the application through your partner community site.

#### See Also

- [_Salesforce DX Developer Guide_: Second-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp.html)
- [Security Review Overview](https://partners.salesforce.com/s/education/appvendors/Security_Review)
- [_Salesforce DX Developer Guide_: Managing Licenses for Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-intro.html)