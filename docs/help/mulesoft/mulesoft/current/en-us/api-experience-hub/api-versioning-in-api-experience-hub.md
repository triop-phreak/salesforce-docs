---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b5b76d9011020e9625476ec1cdcb000abb2076cf852042f7b9158ad10472a476
title: API Versioning in API Experience Hub
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-experience-hub/api-versioning-in-api-experience-hub.md
canonical_url: https://docs.mulesoft.com/api-experience-hub/api-versioning-in-api-experience-hub
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9cd6e5f95d5368ef82368c3e48c66d8ac0a815436c17064785289c09a5af0c6a
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
---
product: API Experience Hub
---

# API Versioning in API Experience Hub

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When an API specification requires nonbreaking corrections, such as changing the text, these changes
are given a patch version change, such as from `3.0.0` to `3.0.1`. API Experience Hub automatically
and immediately imports these updates to all portals in which the API is published, without
requiring any action from the API Experience Hub portal administrator.

## Major Updates to an API Version

When a new version of the API with breaking changes is created, the API Experience Hub portal
administrator controls when and how to publish the new version in the site. The new version appears
in the API edition modal with no visibility, so no one is available to access this API information
in the community. The administrator can set the visibility to the old and the new API versions.

For example, suppose a developer on the API team adds a new resource to an API.

1.  In Design Center, the developer opens the API project, adds the resource to the specification,
    and clicks **Publish to Exchange**.

2.  Because this is a breaking change, the developer changes the API version information in Publish
    API specification to Exchange.

    For example, if the API version is v3, it becomes v4. If the Asset version is 3.0.1, it becomes
    4.0.0. Name and Main file don’t change.

3.  The developer clicks **Publish**.

4.  The previous API version remains in all portals where it was published without any changes.

The portal administrator must then review and publish the changes:

1.  In API Experience Hub, go to **Catalog management**.

    The API is still listed in **Services in the portal**. The new version has visibility **None**.

2.  Next to the API name, click the more options icon.

3.  Change the visibility to **Administrators only**.

4.  Click **Preview in Salesforce Builder** and review the API.

5.  Go to Catalog management.

6.  Next to the API name, click the more options icon.

7.  Change the visibility of the new version.

    Change **Administrators only** to **Everyone** if you want it to be publicly available and
    **Members only** if you want it to be seen only by logged-in members.

    If the visibility is Everyone or Members only, then consumer developers can now see the new API
    version in the Carousel on the portal.
