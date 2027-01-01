---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0b18f496bd4bf7721b5761325df6283c722dec712a1af4eb2a23ef1795c3f97
title: Navigate to a Community Login or Logout (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_to_a_community_login_or_logout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_to_a_community_login_or_logout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5437aa3f55e43169eb0d7d9c5855b6a85a29f4213a2253fff90aee7becd8c593
description: For the managed package runtime, beginning with Vlocity Insurance and Health Spring '20, direct users from an Omniscript to a Community Login or Logout page for authentication.
products:
  - Omnistudio
release: "264"
---
# Navigate to a Community Login or Logout (Managed Package)

For the managed package runtime, beginning with Vlocity Insurance and Health Spring '20, direct users from an Omniscript to a Community Login or Logout page for authentication.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Configure the Navigate Action's additional properties and view alternative page reference types.

1. Set the **PageReference type** property to Login.
2. Set the **Login Action** property to login to direct the user to a login page or logout to direct the user to logout.
3. Preview the Omniscript by activating the Omniscript and placing it in a Community.