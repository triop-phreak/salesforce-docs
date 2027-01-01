---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ffc92cc1988724f5aebf03ebbac67aa38cdd49ceb53e4384297fedb445840c7
title: Integrate with Third-Party Site Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_connectors_site_search_third_party_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_connectors_site_search_third_party_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71ae3ff4175be54a088918c3f0084108a1cdb0f6a67beee91d746f5129830433
description: Integrate your third-party site search to report on prospect queries. Searches on your website show a prospect’s intent. A prospect searching your site for "pricing" is a more clear indicator of interest than just a pricing page view. Site search details vary by provider, so these instructions are general guidelines.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Integrate with Third-Party Site Search

Integrate your third-party site search to report on prospect queries. Searches on your website show a prospect’s intent. A prospect searching your site for "pricing" is a more clear indicator of interest than just a pricing page view. Site search details vary by provider, so these instructions are general guidelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105091e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105091e38 ">To create a site search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105091e38 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Site Search page.
    - In Account Engagement, select **Marketing** | **Site Search**.
    - In the Lightning app, select **Content** and then **Search** | **Site Search**.
2. Click **\+ Add Site Search**.
3. Name the search.
4. Click **Next**.
5. Set up a redirect URL. Use the instructions that match the URL for your search results page.
    
    If your URL looks like http://www.site.com?q=search\_term.
    
    1. Enter the redirect URL for your search. Find the URL by searching the page source for “form action=”.
    2. Select a submit method. Find the method by searching your search form source for “method=”.
    3. Enter the search query variable. It’s between the “?” and first “=” in the search page result URL. In the example URL, the variable is “q”.
    
    If your URL looks like http://www.site.com/example/example/search\_term/word/%3834&$/word.
    
    1. Enter the redirect URL for your search. Find the URL by searching the page source for “form action=”.
    2. Select a submit method. Find the method by searching your search form source for “method=”.
    3. Enter the search query variable. Find the variable by searching your search form source for “name=”.
    
    If your URL looks like http://www.site.com/example/words/search\_term.
    
    1. Enter the redirect URL for your search. Find the URL by searching the page source for “form action=”. Append {query} to the URL.
    2. Select a submit method. Find the method by searching your search form source for “method=”.
    3. Enter the search query variable. Find the variable by searching your search form source for “name=”.
6. Click **Next**.
7. Review your selections, and click **Next**.
8. Copy the post URL.
9. Click **Confirm & Save**.
10. Edit your search page code, and replace the site search form’s action URL with the post URL that you copied.

When a visitor searches your site, the query is passed to Account Engagement. Then, the visitor is sent to the redirect URL that you specified in setup.