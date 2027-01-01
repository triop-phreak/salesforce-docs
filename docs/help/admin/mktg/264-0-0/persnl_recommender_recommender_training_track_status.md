---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6731553a799ee0afa29aa3db6673e9c9b6ae5408ad5bdbdca50a95d98eba6b7d
title: Training a Personalization Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_recommender_training_track_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_recommender_training_track_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90e6b77f7170c79e4a3d8855dab5e65e7d3b34e666bb26bceaf5f8d6fa9f4452
description: After you create a personalization recommender, it starts training on all profile and engagement attributes enabled in the recommender's profile data graph. Track the training progress on the recommender record.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Training a Personalization Recommender

After you create a personalization recommender, it starts training on all profile and engagement attributes enabled in the recommender's profile data graph. Track the training progress on the recommender record.

![Image showing a recommender record with fields showing training status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_recommender_training_status.png)

When tracking the recommender status, keep these considerations in mind.

- A recommender must have an Active status for training to occur.
- Training refreshes every 24 hours for all rule-based recommenders, and for all active, objective-based recommenders.
- A recommender is trained using the Data 360 data graphs that you select. The selected data space determines which data graphs you can choose when creating a recommender.
- Latest Refresh Status indicates the training status for the recommender.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14474e55">Latest Refresh Status</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14474e57">Definition</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Latest Refresh Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d14474e55 ">Processing</td>
              <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d14474e57 ">Indicates that a recommender is undergoing training.</td>
            </tr>
            <tr class="">
              <td data-label="Latest Refresh Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d14474e55 ">Complete</td>
              <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d14474e57 ">Indicates that the recommender has completed a training cycle.</td>
            </tr>
            <tr class="">
              <td data-label="Latest Refresh Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d14474e55 ">Failure</td>
              <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d14474e57 ">
                <p>Indicates that <span>Salesforce Personalization</span> encountered a problem while training the
                  recommender. The training will take place again within 24 hours.&nbsp; If this status
                  persists for more than two training cycles, contact Salesforce Customer
                  Support.</p>
                <p style="margin-bottom:0;"><span>Personalization</span> continues to use the last
                  successful training refresh until it’s replaced by a new successful training
                  refresh.</p>
              </td>
            </tr>
          </tbody>
        </table>
- Last Successful Refresh shows the date and time that the recommender completed training or a training refresh. You can use the recommender when configuring personalization points after at least one refresh is successful.