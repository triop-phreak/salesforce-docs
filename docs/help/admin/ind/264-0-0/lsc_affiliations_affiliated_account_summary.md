---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a84741e01338b22582744c8ffa0f177f74ca4b9277a683e59fa02dc619b0f83e
title: Affiliated Account Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_affiliated_account_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_affiliated_account_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed4337c21215bc31fcc8793187c5602724d16d451738797494a95b9b115fd6c4
description: The Affiliated Account Summary modal provides a customizable view that surfaces essential information about affiliated accounts. Users get immediate access to key details without having to navigate away from their current screen. The feature also includes a quick action button to help users create a visit directly from the summary.
products:
  - Life Sciences
release: "264"
---
# Affiliated Account Summary

The Affiliated Account Summary modal provides a customizable view that surfaces essential information about affiliated accounts. Users get immediate access to key details without having to navigate away from their current screen. The feature also includes a quick action button to help users create a visit directly from the summary.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Healthcare Provider (HCP) details are shown in the account summary only if the HCP is the primary provider for the account. Address details for an account are shown only if these two conditions are met: the account has an active provider account territory info (PATI) record, and it's linked to an active user territory record. The address is fetched from the preferred address field of the PATI record, which stores the associated contact point address.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

On the web, the Affiliated Account Summary modal only displays information related to the account. On the iPad, the Affiliated Account Summary modal consists of two tabs: Account and Account Plans.

Account tab

Both the default modal on the web and the Account tab on the mobile show account details and a "New Visit" quick action button. If needed, you can tailor the information that's shown in the Account tab by editing the Account Summary Columns field set on the Healthcare Provider and Contact Point Address objects. Before you [add fields to the field set](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&type=5&language=en_US), make sure that the user has the approriate access.

Account Plans tab

On the iPad, the Account Plans tab displays the list of active account plans associated with the account, if any. However, as a prerequisite, you must set up [object metadata cache settings for account plans](https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_prerequisites.htm&release=264.0.0&type=5 "Review and complete the prerequisites for Key Account Management. Assign permissions, activate trigger handlers, and create object metadata cache configurations for offline access in the mobile app.").