---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c860b290780b1b480f4f224e7a2f02722fdca12a1b238b20feb1c92afceaf2c
title: Automate Daylight Saving Time Transitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_day_light_saving_adjustment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_day_light_saving_adjustment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86123c972b87ecfc69fc4913a1d20429b7adf51cc39b1e5c4386659b10d2e5dd
description: Configure your org with custom settings to automatically adjust time-sensitive insurance processes during Daylight Saving Time (DST) changes. Enable a custom setting to keep policy workflows accurate by aligning date and time values with your org’s time zone during DST start and end dates. The setting is off by default but can be turned on when DST alignment is required.
products:
  - Insurance
release: "264"
---
# Automate Daylight Saving Time Transitions

Configure your org with custom settings to automatically adjust time-sensitive insurance processes during Daylight Saving Time (DST) changes. Enable a custom setting to keep policy workflows accurate by aligning date and time values with your org’s time zone during DST start and end dates. The setting is off by default but can be turned on when DST alignment is required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Insurance Industries managed package and the Insurance Industries Extension managed package.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, find and select **Custom Settings**.
2. Next to Insurance Configuration Setup, click **Manage**.
3. Click **New** to create a new custom setting.
4. Enter these values
    
    - Name: EnableDSTAdjustment
    - Value: true
5. Save your changes.