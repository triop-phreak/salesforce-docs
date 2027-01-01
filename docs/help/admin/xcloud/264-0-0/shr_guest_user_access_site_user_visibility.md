---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1de90df29fac2be986bf6c44d3e95352b82c47f9fd7fb26126066d921585bbb
title: "Guest User Access: Site User Visibility Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_guest_user_access_site_user_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_guest_user_access_site_user_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf6304f749985c9d9ebb4ecb8710f334357d867e9dc262f2e69dbf2b569f5db4
description: This security setting determines whether users within a specific Experience Cloud site can discover and view the profiles of other members belonging to that same site.
products:
  - Security
release: "264"
---
# Guest User Access: Site User Visibility Control

This security setting determines whether users within a specific Experience Cloud site can discover and view the profiles of other members belonging to that same site.

## Control Name

Guest User Access: Site User Visibility

## Recommended Configuration

Sharing Settings>Organization Wide Sharing Default Edit>Set Site User Visibility to disabled/unchecked.

## Control Overview

This security setting determines whether users within a specific Experience Cloud site can discover and view the profiles of other members belonging to that same site.

## Security Risk If Not Configured

When this setting is enabled, it creates an environment where any authenticated user can bypass standard sharing logic to see the personal details and presence of every other member, leading to unauthorized directory exposure.

## Threat Scenarios

A malicious portal user or a competitor with a valid login uses the search functionality to systematically identify and harvest the names and titles of all other customers or partners registered on the site.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Broad visibility into the site membership leads to a breach of privacy and can result in large-scale social engineering attacks or the unauthorized recruitment of your partners and customers by third parties.

## Higher Risk When

Risk is higher in partner communities where exposing the identities of competing organizations could compromise sensitive business relationships or strategic alliances.

## Low Risk When

If the site is a public help forum where member collaboration is the primary goal and users have already opted into sharing their profiles with the community.

## Business and Integration Considerations

Disabling this visibility can hinder legitimate collaboration and networking features, such as direct messaging or public mentions, which may be essential for the success of a community-driven portal.

## Recommended Remediation

Go to Sharing Settings in Setup, click Edit in the Organization-Wide Defaults section, and ensure that the checkbox for Site User Visibility is deselected.

## Security Health Review Guidance

Security Health Review identifies the restriction of user visibility as a mandatory privacy standard, making sure that a user’s membership in a digital experience remains confidential and isn’t exposed to other participants without a specific business justification.

#### See Also

- [Control User Visibility in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_community_user_visibility.htm&type=5&language=en_US)
- [Site User Visibility Best Practices for Guest Users](https://help.salesforce.com/s/articleView?id=platform.networks_user_visibility_best_practices.htm&type=5&language=en_US)