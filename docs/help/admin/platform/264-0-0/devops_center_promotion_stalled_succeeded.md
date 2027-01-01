---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61744b473e1ba132efbbd01a2788b58123bf1c4e4ee531f1cb58d4d905250468
title: Fix a Stalled Promotion When the Promotion Succeeded
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_promotion_stalled_succeeded.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_stalled_succeeded.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74cfaa27d9a0a42945302ae603d13598fa9a2dd7f71b18968b1494fa2b333819
description: If DevOps Center deployed the changes to the target environment and merged them into the target stage branch, but the promotion doesn’t appear as completed in DevOps Center, update the associated records to reflect the successful result.
products:
  - Salesforce Platform
release: "264"
---
# Fix a Stalled Promotion When the Promotion Succeeded

If DevOps Center deployed the changes to the target environment and merged them into the target stage branch, but the promotion doesn’t appear as completed in DevOps Center, update the associated records to reflect the successful result.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. DevOps Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23743e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23743e90 ">To fix a stalled promotion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23743e90 ">DevOps Center Deployment Manager</td>

          </tr>
        </tbody>
      </table>

To identify where the promotion stalled, see [Troubleshoot a Stalled Promotion](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_stalled.htm&release=264.0.0&type=5 "A promotion can stall while Lifecycle Center deploys changes to the target environment or merges changes into the target stage branch. Check the deployment and change request to determine where the promotion stalled, and then follow the appropriate recovery procedure.").

1. In your DevOps Center org, open Developer Console, then select the **Query Editor** tab.
2. To find the Deployment Result record that’s still in progress, run this SOQL query:
    
    ```
    SELECT Id, sf_devops__Status__c
    FROM sf_devops__Deployment_Result__c
    WHERE sf_devops__Status__r.sf_devops__Status__c = 'In Progress'
    ```
3. If the query returns multiple records, identify the record associated with the affected work item.
    
    Copy the ID of a returned record. Replace `<deployment-result-record-id>` in this query with the copied ID, and then run the query. Repeat for each returned ID until the query returns the affected work item.
    
    ```
    SELECT Id, Name
    FROM sf_devops__Work_Item__c
    WHERE sf_devops__Operation_Status__c = '<deployment-result-record-id>'
    ```
4. In the original query results, select the deployment record associated with the affected work item, and then click **Open Detail Page**.
5. On the Deployment Result record, set **Deployment Id** to `undeployed`, and then save your changes.
6. Click the **AOR-<id>** link in the **Status** field to open the associated Async Operation Result record.
7. On the Async Operation Result record, change **Status** to **Completed**, and then save your changes.
8. In DevOps Center, refresh the Pipeline Stages view.
    
    The stalled-promotion error no longer appears.

#### See Also

- [Fix a Stalled Promotion When the Promotion Failed](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_stalled_failed.htm&release=264.0.0&type=5 "If a promotion failed before DevOps Center deployed the changes to the target environment or merged them into the target stage branch, set the associated async request record status to Error. Then refresh the pipeline and try the promotion again.")
- [Fix a Stalled Promotion When Deployment Succeeds But the Branch Merge Fails](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_stalled_branch_unmerged.htm&release=264.0.0&type=5 "If DevOps Center deployed the changes to the target environment but didn’t merge them into the target stage branch, set the associated async request record status to Error. Then refresh the pipeline and try the promotion again.")