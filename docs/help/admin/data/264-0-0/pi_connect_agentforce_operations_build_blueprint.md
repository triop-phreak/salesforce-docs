---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7bbcd70963ce908d202858617f9242a6da558abec35b7e45478324bd092d85d
title: Build a Regrello Blueprint From a Process Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_agentforce_operations_build_blueprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations_build_blueprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26abb06195f86d4b0687a4ebca01fa6066cd368b5b27d666c0e881aa4a89c224
description: Turn a Business Process Model and Notation (BPMN) process model in Apromore into a draft blueprint in Regrello so your automation starts from how your process actually runs, without manual rebuilding.
products:
  - Data 360
release: "264"
---
# Build a Regrello Blueprint From a Process Model

Turn a Business Process Model and Notation (BPMN) process model in Apromore into a draft blueprint in Regrello so your automation starts from how your process actually runs, without manual rebuilding.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d23567e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23567e55 ">To build a blueprint from a process model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23567e55 ">An Analyst license and blueprint creation permission in Regrello</td>

          </tr>
        </tbody>
      </table>

Your Apromore and Regrello administrators assign the required permissions during onboarding. If **Build Blueprint with Regrello** doesn't appear, ask your administrator to confirm your permissions.

Start from any BPMN model you can access in Apromore. For example, discover an as-is model such as Purchase-to-Pay (as-is) from an event log in Process discoverer, or open a model you created or improved in the BPMN editor.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note Each time you build a blueprint, Regrello creates a new draft blueprint. It doesn't update or create a new version of an existing blueprint.

1. Open the BPMN model in the BPMN editor.
2. In the toolbar, click **Build Blueprint with Regrello**.
    
    Regrello opens in a new tab and prepares the blueprint. If you aren't signed in to Regrello, sign in through your single sign-on provider to continue.
3. In Regrello, review the roles, fields, and blueprint summary, and then click **Continue**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)

Tip After the blueprint runs, monitor it with Apromore to measure the impact of your changes. See [Monitor a Regrello Workflow](https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations_monitor.htm&release=264.0.0&type=5 "Open a blueprint's default Apromore dashboard from Regrello to review workflow and task metrics.").