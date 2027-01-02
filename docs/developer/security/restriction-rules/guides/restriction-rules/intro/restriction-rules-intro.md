---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a1adf1efed58f5cc09ffb30f2ad3759da85377f794179ab2ec8c1e8f2db50cf
title: About This Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/restriction-rules/guides/restriction-rules/intro/restriction-rules-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80de2805a85a688ab4aa605598f3ce953c79f1d64b4d0f240c7d33516092fabf
products:
  - Security
---

# About This Guide

Restriction rules are a record-level access control mechanism that allows you to grant granular visibility to specified users. This guide outlines the different use cases of restriction rules and describes how to set them up using the Tooling or Metadata API.

Restriction rules are available in Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

Before creating restriction rules, turn off Salesforce Classic for your org. Find instructions at [Turn Off Salesforce Classic for Your Org](https://help.salesforce.com/s/articleView?id=xcloud.lex_enable_users_disable_switcher.htm&type=5).

Set up restriction rules in Salesforce by navigating to a supported object in the Object Manager.

You can provide feedback and suggestions for restriction rules in the [Restriction Rules](https://trailblazers.salesforce.com/_ui/core/chatter/groups/GroupProfilePage?g=0F94S000000Gwle) group in the Trailblazer Community.

-   **[Restriction Rules](https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-about.md)**  


    Restriction rules let you enhance your security by allowing certain users to access only specified records. They can prevent users from accessing records that can contain sensitive data or information that isn’t essential to their work. Restriction rules are available for custom objects, external objects, contracts, events, quotes, tasks, time sheets, and time sheet entries and can be configured in the Object Manager or through the Tooling or Metadata API.

-   **[Quick Start: Control Which Tasks the Sales Team Can Access](https://developer.salesforce.com/docs/platform/restriction-rules/quickstart/restriction-rules-quickstart.md)**  


    In this Quick Start, we create a restriction rule that controls which tasks members of the Sales Team can access.

-   **[Considerations](https://developer.salesforce.com/docs/platform/restriction-rules/restriction-rules-considerations.md)**  


    Keep these considerations and limitations in mind while using restriction rules.

-   **[Example Scenarios](https://developer.salesforce.com/docs/platform/restriction-rules/examples/restriction-rules-examples.md)**  


    Refer to these sample restriction rules that fulfill different access requirements. To review how these example scenarios are built in Salesforce, see Restriction Rule Example Scenarios in Salesforce Help.

-   **[Tooling API Reference](https://developer.salesforce.com/docs/platform/restriction-rules/restriction-rules-reference-tooling.md)**  


    This section provides more information on the RestrictionRule Tooling API object used to create restriction rules.

-   **[Metadata API Reference](https://developer.salesforce.com/docs/platform/restriction-rules/restriction-rules-reference-metadata.md)**  


    This section provides more information on the RestrictionRule Metadata API type used to create restriction rules.


**See Also**  


-   [*Salesforce Help*: Restriction Rules](https://help.salesforce.com/s/articleView?id=platform.security_restriction_rule.htm&type=5)

