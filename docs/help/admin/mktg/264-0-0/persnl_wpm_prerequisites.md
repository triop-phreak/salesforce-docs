---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 175fc9b4e5362065725ab9157e4dc3b9ef445c4e4dc13aaafe62f74f684a9025
title: Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_wpm_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdf8d724ed292e4c3628b3276f8348b17d92ab5a36af788c10b5bf5abaeb9256
description: Before using Web Personalization Manager, you need to configure the Salesforce Interactions Web SDK, set up personalization points, and ensure users have the necessary permissions.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Prerequisites

Before using Web Personalization Manager, you need to configure the Salesforce Interactions Web SDK, set up personalization points, and ensure users have the necessary permissions.

- Configure the Web SDK using [Personalize Web Experiences with the Salesforce Interactions SDK](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-web-experiences.html).
- Make sure to configure personalization points. A personalization point integrates the data space, profile data graph, personalization type, and response template to deliver personalized content. See [Configure a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_personalization_point_configure.htm&release=264.0.0&type=5 "When you configure a personalization point, you define the data space that the personalization point uses for data and the profile data graph to use for making decisions. You also select a personalization type to define the kind of personalization to provide and a schema to ensure that decision responses appear in a consistent format.").
- Users need a Personalization Admin or Personalization User permission set to access Web Personalization Manager. For more information, see [Personalization Standard Permission Sets](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_assign_standard_permission_sets_to_users.htm&release=264.0.0&type=5 "Use standard, predefined permission sets to define Salesforce Personalization user roles, or clone a standard permission set and customize it.").
- Enable third-party cookies in your browser to use Web Personalization Manager securely.

#### See Also

- [Salesforce Personalization and Data 360 Setup](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup.htm&release=264.0.0&type=5 "Salesforce Personalization in Marketing Cloud Next is a Customer 360 application that connects and provides personalized experiences across clouds. To use Salesforce Personalization, define the appropriate permissions, and install and configure Data 360 to work with Personalization data model objects.")
- [Customize Permission Sets](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_permission_set_create.htm&release=264.0.0&type=5 "While the standard permission sets cover most use cases, you can clone a permission set to create a custom version with more granular control.")
- [_Developers:_ Personalize Web Experiences with the Salesforce Interactions SDK](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-web-experiences.html)