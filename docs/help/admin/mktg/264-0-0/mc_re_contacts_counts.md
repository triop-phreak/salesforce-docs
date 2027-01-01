---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e598892bed1f79cf0c3a4f8fc8888dd41a68d3eb99702c959a1bcc1eeee19463
title: Contacts Count Report in Analytics Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_contacts_counts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_contacts_counts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43ca567b496b56fe54c5fe6afda7bc2d2732c1e7c7798bedc7c7c36ae1edcac6
description: The Contact Count report contains information on the total number of contacts in an account, and it runs weekly. The report also shows the Month End Report that runs on the last day of the month.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Contacts Count Report in Analytics Builder

The Contact Count report contains information on the total number of contacts in an account, and it runs weekly. The report also shows the Month End Report that runs on the last day of the month.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_important.png)

Important To view this report, enable the Access permission under Contacts. Find this permission in the Reports Catalog section of the Reports permission node.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37900e39">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37900e42">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e39 ">Total distinct contacts</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e42 ">
            <p>Number of distinct contacts used for billing purposes, it comprises: </p>
            <ul>
              <li> Count of unique Contact Keys regardless of the channel source
                or method in which the contact entered Salesforce Marketing
                Cloud. See <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_cab_contact_definition_and_count_determination.htm&amp;language=en_US" target="_blank">Contact Definition and Count
                  Determination in Contact Builder </a>for more
                information.</li>
              <li>Contact key counts in populations to whom no sends have been
                attempted yet.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e39 ">Distinct email addresses</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e42 ">Number of distinct email addresses other than those addresses deleted
            from the email channel. Unique email addresses used by more than one
            subscriber are counted only one time in this subtotal. This subtotal
            doesn’t apply to the formula that computes Total Distinct
            Contacts.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e39 ">MobilePush contacts</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e42 ">Number of mobile device addresses. This count is only for reference
            and doesn’t apply to the formula that computes total distinct
            contacts.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e39 ">MobileConnect contacts</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e42 ">Number of mobile SMS numbers. This count is only for reference and
            doesn’t apply to the formula that computes total distinct
            contacts.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e39 ">GroupConnect contacts</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e42 ">Number of mobile LINE addresses. This count is only for reference and
            doesn’t apply to the formula that computes total distinct
            contacts.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e39 ">Number of contacts in populations</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e42 ">Contact key counts in populations to whom no sends have been
            attempted yet.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e39 ">Contacts from Triggered Sends</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e42 ">Total number of contacts associated with triggered sends but not
            associated with the All Subscribers list or another list in the
            triggered send configuration. Contacts from triggered sends that are
            performed at the child BU level aren’t included in Total Distinct
            Contacts.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e39 ">Leads from Sales and Service Clouds</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e42 ">Number of leads synchronized from Sales and Service clouds using
            Synchronized Data Sources in MC Connect.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e39 ">Contacts from Sales and Service Clouds</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e42 ">Number of contacts synchronized from the Sales and Service clouds
            using Synchronized Data Sources in MC Connect.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e39 ">Overlapping Leads and Contacts from Sales and Service Clouds</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e42 ">Number of leads converted to contacts in the Sales and Service clouds
            based on the two previous subtotals.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e39 ">V2 Leads from Sales and Service Clouds</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e42 ">Number of leads synchronized from Sales and Service Clouds using
            version 3 or earlier of the Salesforce Connector.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e39 ">V2 Contacts from Sales and Service Clouds</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e42 ">Number of contacts synchronized from Sales and Service Clouds using
            version 3 or earlier of the Salesforce Connector.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e39 ">Leads, Contacts, and Accounts from Microsoft Dynamics CRM</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37900e42 ">Number of leads, contacts, and accounts respectively synchronized
            from Microsoft Dynamics CRM using the Dynamics CRM connector.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Contacts Count Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_contacts_counts.htm&language=en_US)
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")
- [Get Started with Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_re_reports.htm&release=264.0.0&type=5 "The Reports Overview screen provides access to all reports available for Email Studio, Mobile Studio, CloudPages, Microsites, Journey Builder, and Contact Counts.")