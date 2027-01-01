---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 673638b5c529e1040463c85c5f5940a7e4d3ace42b5a65b20755371eecfd8591
title: Set Up Contact Intelligence View and Lead Intelligence View for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_prm_setup_ci_li.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_prm_setup_ci_li.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc58718aa22df30a765f173bfb1cca4d60f26d77089a319db37b16b2b881c828
description: Salesforce admins and Experience Cloud site developers must work together to set up Contact Intelligence View and Lead Intelligence View in supported Experience Cloud sites. First, Salesforce admins must turn on the two sales features in Salesforce and assign permissions to partners. Then Experience Cloud site developers must verify that the Enhanced List View component is added to the Experience Cloud site and published for partners. For vendors who purchase add-on licenses or are comfortable granting partners with more object permissions, more features can also be configured.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Set Up Contact Intelligence View and Lead Intelligence View for Partners

Salesforce admins and Experience Cloud site developers must work together to set up Contact Intelligence View and Lead Intelligence View in supported Experience Cloud sites. First, Salesforce admins must turn on the two sales features in Salesforce and assign permissions to partners. Then Experience Cloud site developers must verify that the Enhanced List View component is added to the Experience Cloud site and published for partners. For vendors who purchase add-on licenses or are comfortable granting partners with more object permissions, more features can also be configured.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for partners in Experience Cloud <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a>, accessed through Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Sales Cloud or Service Cloud. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a> is required for each partner user.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and for an extra cost in <strong>Enterprise</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9241e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9241e84 ">To turn on Contact Intelligence View and Lead Intelligence View in Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9241e84 ">
              <p>Customize Application</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [User License and Experience Cloud Template Support for Partner Relationship Management](https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&type=5&language=en_US)
2. From Setup, in the Quick Find box, enter PRM, and then select **Partner Productivity.**
3. Turn on the enhanced list view features that you want partners to have access to.
    1. From the Set Up Contact Intelligence View section, click **Go to Contact Intelligence View**.
    2. From the Contact Intelligence View Setup page, turn on Contact Intelligence View.
    3. Return to the Partner Productivity page described in step 2.
    4. From the Set Up Lead Intelligence View section, click **Go to Lead Intelligence View**.
    5. From the Lead Intelligence View Setup page, turn on Lead Intelligence View.
4. Assign permission sets to partners.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Assign permission sets to partners for the features you enabled: Contact Intelligence View for Partners and Lead Intelligence View for Partners.
5. [Experience Cloud Template Configuration Requirements for Partner Relationship Management Features](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_prm_setup_ec_templates.htm&release=264.0.0&type=5 "Some Experience Cloud templates come with configured Partner Relationship Management (PRM) features. The steps for adding each feature to your site depend on which features you’re enabling, which Experience Cloud template you’re using, and the Salesforce release in which you create your site.")
    
    Some templates require less setup than others.
    
    Steps 1–4 give partners basic Contact Intelligence View and Lead Intelligence View features.
    
    - Metrics that reflect activity health across all contacts or leads, such as Overdue, Upcoming, and No Activity
    - Quick filters for narrowing the opportunities list by owner or the time frame the record was created.
6. [Enable more features](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_prm_setup_enhanced_views.htm&release=264.0.0&type=5 "Salesforce admins can enable more Contact Intelligence, Lead Intelligence, and Pipeline Inspection features for partners by assigning add-on licenses and giving partners access to more objects. Learn which features are supported and how to complete the setup for each.") that require add-on licenses or giving partners more object access.