---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e956a076d18eb65813299127361d5167efc59cfad6b051f52763711163f89000
title: Deploy or Revert Actions in Sandbox Mode in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_sbox_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_sbox_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39cdec328718dba079aa0428b3840b57c15e2fc82f1a847d71b61a24b4245519
description: In sandbox mode you can deploy or revert changes.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Deploy or Revert Actions in Sandbox Mode in Marketing Cloud Intelligence

In sandbox mode you can deploy or revert changes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d54120e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d54120e38 ">To deploy or revert changes in sandbox entities</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54120e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Go to Sandbox Mode.
2. Make changes in your workspace. For example, delete a report.
3. Click the bulleted list icon in the menu bar to access the Sandbox Management Center.
4. To deploy the action to production mode, select the entity and click **Deploy**.
5. To revert the action, select the entity and click **Revert**.
    
    The following happens when reverting:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">If an entity was added, revert removes the entity.</td></tr><tr class=""><td class="slds-cell-wrap">If an entity was edited, revert cancels the editing changes and brings the entity back to its original settings.</td></tr><tr class=""><td class="slds-cell-wrap">If an entity was deleted, revert cancels the deletion, and the entity returns to sandbox.</td></tr></tbody></table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note To deploy a Classification data stream or any classification rule’s underlying entities, you must deploy the related classification rule.