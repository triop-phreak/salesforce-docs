---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5ec109a9c337de7b62ef13a206ff5e70472dde4bcf976637a3e1883bf2b57b6
title: Einstein Search Terms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_glossary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_glossary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 202ba79c9184de7b9446048f8b8dcacd23dc92f38d63f7aff58f652c7b7995c6
description: Learn the definitions of terms associated with Einstein Search and how they apply to the search experience.
products:
  - Cross Cloud
release: "264"
---
# Einstein Search Terms

Learn the definitions of terms associated with Einstein Search and how they apply to the search experience.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30054e36">Term</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30054e39">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d30054e36 ">
            <p style="margin-bottom:0;">Lemmatization</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30054e39 ">
            <p>Resolves a word to its root while retaining the meaning of the word. The root form
              helps to identify variations of a noun or verb.</p>
            <ul>
              <li>A search for the word <kbd>feature</kbd> returns results for features.</li>
              <li>A search that includes the word <kbd>adds</kbd> matches items that contain
                the words adds, adding, and added.</li>
              <li>A search for the word <kbd>name</kbd> can return the words name, names, and
                named.</li>
            </ul>
            <p style="margin-bottom:0;">Matches on different forms of a word rank lower than matches on the exact term in search
              results. You can search on one version of a word and get matches for other forms of that
              word.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d30054e36 ">
            <p style="margin-bottom:0;">Synonym Groups</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30054e39 ">
            <p>Words or phrases that the search engine treats equally. When users search, they find
              matches for all terms in a synonym group. For example, if a synonym group contains the terms
              thumb drive, flash drive, and memory stick, a search for <kbd>thumb drive</kbd>
              returns all three terms.</p>
            <p>The two types of synonym groups are:</p>
            <ul>
              <li><strong class="uicontrol">Standard synonym groups</strong>: Common English language groups provided
                by Salesforce and available to all orgs for Salesforce Knowledge entities. An admin must
                enable standard synonym groups.</li>

              <li><strong class="uicontrol">Custom synonym groups</strong>: An admin creates a custom group
                specifically for an org.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d30054e36 ">
            <p style="margin-bottom:0;">Spelling Correction</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30054e39 ">
            <p>Search returns results that match corrected spellings of your search terms. A
              message at the top of the search results page tells you that results include spelling
              corrections. If results include matches for your original search term, search again to show
              results for only that term.</p>
            <p>Spelling correction is also available for instant results,
              although no message is shown. For instant results, spelling correction works only for one
              term, even if you enter multiple terms. If multiple terms are misspelled, correction is only
              applied to the first term. Instant results spell correction isn’t available for knowledge
              articles. </p>
            <p>Spelling correction is applied in these ways.</p>
            <ul>
              <li>Search uses the name fields of existing records to identify potential spell corrections.
                Sometimes search results from Global Search differ from searches on an object. This
                difference can be due to the size of the data set for the name fields for an object. With
                Global Search, you get more results, as there are more objects searched on for a term.</li>
              <li>For all objects except Chatter, searches for spell-corrected terms apply to all
                searchable fields of supported objects. For Chatter, we search the post and comment
                text.</li>
              <li>For each object, there can be a different spelling correction for the same term.</li>
              <li>Spelling correction isn’t performed on search queries that include a wildcard (jo*), a
                number (PD200), exact matches, or terms in quotation marks.</li>
              <li>For spell correction to work on a supported object with multiple name fields, all name
                fields must be accessible for spell correction to apply.</li>
              <li>If the object has only one name field, that field is of AutoNumber data type, search
                does not apply spell-correction to the object.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d30054e36 ">
            <p style="margin-bottom:0;">Nicknames</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30054e39 ">
            <p>Can’t remember if someone goes by Mike or Michael? You can look for a name, and the
              returned results include matches for related nicknames. Nicknames are ranked lower than
              exact matches in search results, but not always. Many factors determine how results are
              prioritized.</p>
            <p>Examples of related nicknames that search returns:</p>
            <ul>
              <li><kbd>Milk</kbd> returns as Mike, Mikhail, or Mikah.</li>

              <li><kbd>Mike Smith</kbd> returns as Michael Smith.</li>

              <li><kbd>Chelsey</kbd> returns as Chelsea.</li>

              <li><kbd>Yung</kbd> returns as Young.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d30054e36 ">
            <p style="margin-bottom:0;">Expanded Searches</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30054e39 ">
            <p style="margin-bottom:0;">Salesforce expands searches by including records whose name contains part of the term that
              you entered. For example, when you search for <kbd>lap</kbd>, the term laptop is
              also returned. When your search contains punctuation or special characters, Salesforce
              expands the query to look for other possible results. For example, searching for
              <kbd>1234.Silver</kbd> returns a record for XYZ-1234-Silver.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d30054e36 ">
            <p style="margin-bottom:0;">Knowledge Article Query Fallback</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30054e39 ">
            <p>If your knowledge article search finds fewer than 20 results that contain all your search
              terms, search returns results that match any of your search terms. This feature, called
              query fallback, is only for the Knowledge Article object.</p>
            <p>For example, when you enter the term <kbd>beach house</kbd>, you can receive
              one of these responses.</p>
            <ul>
              <li><strong class="uicontrol">Results without Query Fallback</strong>: Returns records with beach and
                house in the searchable fields.</li>

              <li><strong class="uicontrol">Results with Query Fallback</strong>: Returns records with beach or house
                in the searchable fields.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- **[Objects and Languages Affected](https://help.salesforce.com/s/articleView?id=ai.search_glossary_objects.htm&release=264.0.0&type=5)**  
    Lemmatization, synonym groups, spelling correction, and nicknames all affect different objects. Review each term, and see which objects and languages it searches on.