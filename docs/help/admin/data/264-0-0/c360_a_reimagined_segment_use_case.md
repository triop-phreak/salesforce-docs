---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e0491334608c62fa55eecdc3c54a4a88f60b6a5c5acd8e889ece9c5fd1003c3
title: "Use Case: Create and Schedule a Segment (Beta)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_reimagined_segment_use_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_reimagined_segment_use_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce11177ed94611b1abeef75a04b2734c094d04eb4b6f63b9eb0c0c14a7b846cc
description: You want people who are over 18 and who either have a Gold loyalty tier or clicked an email with Winter in the subject. People who must not be contacted stay out of the segment. You want the segment to publish every Monday.
products:
  - Data 360
release: "264"
---
# Use Case: Create and Schedule a Segment (Beta)

You want people who are over 18 and who either have a Gold loyalty tier or clicked an email with Winter in the subject. People who must not be contacted stay out of the segment. You want the segment to publish every Monday.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Reimagined Segment Builder is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## Step 1: Create the Segment

Create a standard segment named High Value Customers on Individual, and keep the 90-day time range.

1. On the **Segments** page, click **New**.
2. Under **Choose how you want to build segments**, select **Use the Reimagined Builder**, and then click **Next**.
3. Enter the segment name High Value Customers, and then select the default data space.
4. For **Segment On**, select Individual. For **Time Range**, keep 90 Days.
5. For **Segment Type**, select **Create a Standard Segment**.
6. Click **Build Segment**.

## Step 2: Add the People to Include

Include people over 18 who are Gold loyalty members or who clicked an email with Winter in the subject.

1. On the **Define** tab, in **Include profiles who match these filters**, click **Add Filter**.
2. Select Age on Individual. Set the operator to **Is Greater Than**, enter 18, and click **Save Changes**.
3. Click **Add Filter** again. Select Loyalty Tier. Set the operator to **Is Equal To**, set the value to Gold, and click **Save Changes**.
4. Click **Add Filter** again. Select **Engagement Action** on Email Engagement. Set it to **Is Equal To** Click. Click **Add condition**, set Subject Line Text to **Contains** Winter, and click **Save Changes**.
    
    The container reads Count is at least 1 WHERE.
5. Set the Include operator to **AND**.
    
    The section reads **Include profiles matching all of the below**.
6. Click **Group filters** between Loyalty Tier and the email container. Set that group to **OR**.
    
    The group reads **Include profiles matching any of the below**.

## Step 3: Exclude People Who Must Not Be Contacted

Keep people whose Do Not Contact Status is True out of the segment.

1. Under **Then Exclude**, in **Exclude profiles who match these filters**, click **Add Filter**.
2. Select Do Not Contact Status, set the value to True, and click **Save Changes**.
    
    The card reads Do Not Contact Status Is True.

## Step 4: Check the Audience

Confirm how many people match before you save.

Click the refresh icon next to the count at the top of the builder.

The count shows how many people match, out of the total population. On a filter, click **Count filter population**. After the count, the button shows the number of members. If the number is much larger or smaller than you expect, review your filters and recount.

## Step 5: Schedule the Publish

Publish the segment every Monday at 6:00 AM, with no end date.

1. Open the **Schedule** tab.
2. Under **Publish Schedule**, set **Schedule** to **On**.
3. For **Frequency**, select **Weekly**, and then select Monday under **Scheduled Day(s)**.
4. Set the **Start Date** to the coming Monday and the **Start Time** to 6:00 AM.
5. For **End**, keep **No end date**.

## Step 6: Save the Segment

Save the segment and return to the Segments page.

1. Click **Save**.
2. Wait until Save finishes.
    
    The builder reports that the save was successful and a recount has started.
3. Click **Close** to return to the Segments page.

The High Value Customers segment includes people over 18 who are Gold loyalty members or who clicked an email with Winter in the subject. It excludes people whose Do Not Contact Status is True. It publishes every Monday at 6:00 AM.

To send the segment’s members to a destination, create an activation target, an activation, and then activate the segment membership to that target.