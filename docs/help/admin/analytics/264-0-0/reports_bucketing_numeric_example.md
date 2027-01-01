---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a885790ef92ccecacc793c8b9868a565bc530bbe37971cc5cc0c19b716c09c1b
title: "Numeric Bucketing Example: Deal Size"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_bucketing_numeric_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_bucketing_numeric_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3fc0ed44cecbcc3491548e72d2822c02d7230419e49077600641b7345d9be83
description: To gain insight into your deals, use bucketing to group by deal size instead of looking at individual deals. This lets you concentrate on the large deals that affect your quota the most.
products:
  - Cross Cloud
release: "264"
---
# Numeric Bucketing Example: Deal Size

To gain insight into your deals, use bucketing to group by deal size instead of looking at individual deals. This lets you concentrate on the large deals that affect your quota the most.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing and Legacy Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d68104e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68104e78 ">To create, edit, and delete reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68104e78 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Legacy Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                  <p style="margin-bottom:0;">Report Builder</p>
                </dd>


                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                  <p style="margin-bottom:0;">Report Builder</p>
                </dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

1. Create or edit a standard opportunity report.
2. In the Fields pane of the report builder, double-click **Add Bucket Field** or drag it into the report.
3. For Source Column, select Amount.
4. For Bucket Field Name, enter Deal Size.
5. Under Define Ranges, enter 1000 in the first row. This represents the maximum for a small deal. Name this range Small.
6. Click **Add** and enter 25000 in the second row. This represents the maximum for a medium-size deal. Name this range Medium.
7. By default, the last range is any amount over the previous range. You don’t need to enter a number for this range. Name this range Large.
8. Click **OK**.

With numeric bucket fields, each range is greater than the lower number, up to and including the higher number. Once you’ve set up this bucket field, amounts will be bucketed as follows:

 
| Amounts | Bucket |
| --- | --- |
| 1000 or less | Small |
| 1001 to 25000 | Medium |
| 25001 or more | Large |

![Edit Bucket Field dialog with bucket field and three ranges configured as described in the steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/reports_buckets_numeric_example.png)

#### See Also

- [Edit a Numeric Bucket Field](https://help.salesforce.com/s/articleView?id=analytics.reports_bucketing_numeric.htm&release=264.0.0&type=5 "A numeric bucket helps you sort data that can be described in terms of numbers.")