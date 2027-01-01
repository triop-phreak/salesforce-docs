---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b48c02e08925ecae1f3335bbeb036fb648195e36679b33c31a44de46208c79a
title: How Search Results are Ordered
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_relevancy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_relevancy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a30ee47a5c6050d19b786f91694c20a6c4f1ce7709cbc6d7399eda7586ef3049
description: The search engine sorts results most relevant to the user based on search term frequency, order, uniqueness, record activity, and access permissions. Search result relevance can vary for each user. Search returns only the records that you have access to view.
products:
  - Cross Cloud
release: "264"
---
# How Search Results are Ordered

The search engine sorts results most relevant to the user based on search term frequency, order, uniqueness, record activity, and access permissions. Search result relevance can vary for each user. Search returns only the records that you have access to view.

On the search results page, your most relevant records appear first. The order of results depends on several factors, such as:

- How often your search term appears in a record
- Whether there's an exact match
- How unique your search term is
- How much you've interacted with the record

## How Records are Ranked

The search engine uses many factors to prioritize records. These factors aren't listed in the order they’re applied or by importance.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44778e62">Ranked By:</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44778e65">Why?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Ranked By:" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e62 ">
              <p style="margin-bottom:0;">Frequency</p>
            </td>

            <td data-label="Why?" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e65 ">
              <p style="margin-bottom:0;">Prioritizes records that include more occurrences of the search term. In addition,
                records that contain all or more of the multiple search terms entered are prioritized
                higher.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ranked By:" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e62 ">
              <p style="margin-bottom:0;">Uniqueness</p>
            </td>

            <td data-label="Why?" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e65 ">
              <p style="margin-bottom:0;">Prioritizes records that contain unique terms, under the assumption that uniqueness
                increases the likelihood of a relevant match.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ranked By:" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e62 ">
              <p style="margin-bottom:0;">Location</p>
            </td>

            <td data-label="Why?" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e65 ">Prioritizes records with the search term in the name, title, or subject type
              fields.</td>

          </tr>
          <tr class="">
            <td data-label="Ranked By:" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e62 ">
              <p style="margin-bottom:0;">Proximity</p>
            </td>

            <td data-label="Why?" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e65 ">
              <p style="margin-bottom:0;">Prioritizes records with the search terms closer together with few or no intervening
                words. Records that contain the same sequence of terms are prioritized higher. Similarly,
                if a single alphanumeric string is indexed with multiple tokens, exact matches are
                prioritized over matches with intervening words.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ranked By:" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e62 ">
              <p style="margin-bottom:0;">Ownership</p>
            </td>

            <td data-label="Why?" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e65 ">
              <p style="margin-bottom:0;">Prioritizes records that you own.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ranked By:" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e62 ">
              <p style="margin-bottom:0;">Length</p>
            </td>

            <td data-label="Why?" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e65 ">
              <p>Normalizes the number of instances of a term in a record so that longer documents aren't
                given undue priority over shorter ones. This boost applies to Salesforce Knowledge records
                only.</p>
              <p style="margin-bottom:0;">Normalizes the number of instances of a term in an attachment. Attachments with many
                instances of a search term aren't given undue priority over more relevant records with
                fewer instances. Applies only to Salesforce Knowledge records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ranked By:" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e62 ">
              <p style="margin-bottom:0;">Record Activity</p>
            </td>

            <td data-label="Why?" class="slds-cell-wrap" style="vertical-align:top;" headers="d44778e65 ">
              <p>Prioritizes <strong>records</strong> that are frequently viewed or edited and records that have
                more associated records, such as related lists. The creation date of the data doesn't
                affect result priority.</p>
              <p>Prioritizes <strong>feed posts</strong> by various factors, including a higher number of likes and
                comments. For Q&amp;A relevance, answers marked as best are prioritized. This
                prioritization applies only to feed and Napili Q&amp;A posts in Lightning Experience and
                the Salesforce mobile app when the <strong class="uicontrol">Top Posts</strong> view is selected.</p>
              <p style="margin-bottom:0;">Prioritizes Salesforce <strong>Knowledge</strong> records by various factors, including ratings and
                thumbs-up votes.</p>
            </td>

          </tr>
        </tbody>
      </table>

## How Objects are Ranked in the Top Results Page

When you use global search in Lightning Experience, you're taken to the Top Results page first. Top Results lists the results for your most frequently used objects. The search engine uses a couple factors to prioritize objects.

- Frequency prioritizes objects that you use most often.
- Search term prioritizes objects that are commonly associated with a search term. For example, a person's name is more commonly associated with contact or user objects.