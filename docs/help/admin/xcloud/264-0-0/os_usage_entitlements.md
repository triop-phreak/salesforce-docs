---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 365fe9429ecaf03bdcac99b25bc32331f7cc5a9f0511b6b741e520661e7f216c
title: Omnistudio Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_usage_entitlements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_usage_entitlements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 757e897513bd7bef8873b6793de78324b1965f564428030deb6e40bbfbd8de21
description: Omnistudio usage is governed by the consumption of Omnistudio calls. Understand how different activities and components contribute to your usage to better manage your org’s entitlements.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Usage

Omnistudio usage is governed by the consumption of Omnistudio calls. Understand how different activities and components contribute to your usage to better manage your org’s entitlements.

To see the number of Omnistudio calls that you used up, check the Usage-Based Entitlements setup configuration. See [View Your Salesforce Org’s Usage-Based Entitlements](https://help.salesforce.com/s/articleView?id=platform.users_usagebased_entitlements_viewing.htm&type=5&language=en_US).

## Omnistudio Call Definition

An Omnistudio call is the primary unit of consumption. Usage is tracked at the org level and resets monthly based on your contract terms.

 
| Usage Type | Description |
| --- | --- |
| Omniscript invocation | One invocation of a parent Omniscript counts as one (1) Omnistudio call. |
| Child components | Invocations of child Omniscripts within a parent Omniscript do not count toward your usage. Only the parent execution is recorded. |
| Data and UI components | The execution of Flexcards, Data Mappers, or Integration Procedures does not consume Omnistudio calls. |

## Monthly Entitlements by Edition

Access to Omnistudio is included with most Industry Cloud Base SKUs. Your monthly allowance of Omnistudio calls depends on your Salesforce edition:

 
| Industry Cloud Edition | Included Monthly Omnistudio Calls (per Org) |
| --- | --- |
| Enterprise Edition (EE) | 100,000 |
| Unlimited (UE) or Performance (PE) Edition | 1,000,000 |

## Scaling Your Consumption

If your business needs exceed the standard monthly allocation, you can purchase additional capacity in fixed increments:

- Add-on names:
    
    - Omnistudio Designer
    - Omnistudio Runtime
    - Omnistudio Runtime for Communities
- Capacity: Adds 200,000 calls per month to your org-wide entitlement.

## Monitoring Usage

Administrators can monitor real-time consumption and remaining balances directly within the Salesforce platform.

From Setup, in the Quick Find box, enter Company Information, and then select **Company Information**. Scroll to the **Usage-based Entitlements** section to view the maximum number of Omnistudio calls allowed for your organization and the amount currently used.