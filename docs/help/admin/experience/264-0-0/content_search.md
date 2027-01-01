---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f366b9ead1b321c97d40c96476f01a49f174e4c71649cc007926245dd5c1dff3
title: Search for Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/content_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.content_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe0a8a71b546ffd134247b91aad3e5dc1961328b93d1a0bc3f0e7178f0b0a037
description: The Content tab displays files, content packs, web links, and Google docs that are published in your Salesforce CRM Content libraries.
products:
  - Experiences
release: "264"
---
# Search for Content

The Content tab displays files, content packs, web links, and Google docs that are published in your Salesforce CRM Content libraries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28084e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28084e80 ">To search Salesforce CRM Content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28084e80 ">
              <p><samp class="parmname">Salesforce CRM Content User</samp> checked in your personal
                information</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Member of the library</p>
            </td>

          </tr>
        </tbody>
      </table>

If Chatter is enabled, and your admin has enabled the setting to show Salesforce Files in Salesforce CRM Content, files posted to Chatter groups, and other files that aren’t private or privately shared, are also displayed on the Content tab. The top 20 most recently modified items are listed by default. You can filter the list using the Filter Your Results sidebar.

To search for specific content:

1. From the Search dropdown list, restrict your search to a specific library or choose to search in all libraries. If available, restrict your search to only Salesforce Files or only files in Chatter groups you're a member of. To display all the locations where content appears, click **Display Options** and select **Display Locations**. The locations are listed under each title.
2. Enter your search term and click **Go!**. Salesforce CRM Content performs a full-text search of rich text format (RTF), UTF-8 encoded TXT, HTML, XML, Adobe® PDF, and Microsoft® Word, Excel, and PowerPoint files.
3. If your administrator has enabled multi-language support, you can restrict your search to a specific language. By default, Salesforce CRM Content searches all the content in your libraries that is published in your default user language. Searching in all languages also searches the titles, author names, tags, file extensions, and custom fields of content in all languages.
    
    Searching in all languages does not search the text or description of documents that were published in languages other than your default user language.
4. Optionally, in the Filter Your Results sidebar, filter your search results by file format, featured content, author, tag, libraries, language, custom field, or Chatter group (if available). The number in parentheses next to each filter type shows you how many matching files, content packs, web links, and Google docs are in the search results.

The Content tab provides several options.

- To customize your view by adding sortable columns for various content criteria (such as Size and Publication Date), click **Display Options**. Display Options also lets you choose display descriptions, tags, and locations.
- **Display Locations** shows the libraries and Chatter groups where the content appears. **My Libraries: none** or **My Chatter Groups: none** means that the file is a Salesforce file and is not part of any libraries or Chatter groups. The “smart bar” graphic for downloads, comments, ratings, and subscribers lets you compare files, content packs, Google docs, and links within a search result set.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)
    
    Note Chatter groups are included in **Display Locations** only if Chatter is enabled, and if your administrator has enabled the setting to show files in Salesforce CRM Content.
- To create a zip file with your selected content, select one or more files, and click **Download**. Web links and Google docs can’t be included in zip files.
- To see a snapshot of information about a file, content pack, Google doc, or web link, and options such as subscribing, voting, and downloading, hover over a file icon.
- To toggle a subscription on or off, click the subscription icon next to the file name.
- To view the content details page, click the file name. The content details page provides all the available information about a file, content pack, Google doc, or link.

Search supports several file types and has file size limits. If a file exceeds the maximum size, the file’s content isn't searched, but the file's author name, tags, file extension, and custom fields are.

  
| File Type | File Extensions | Maximum File Size for Search |
| --- | --- | --- |
| HTML | .htm, .html, .xhtml | 5 MB |
| PDF | .pdf | 25 MB |
| PPT | .ppt, .pptx, .pptm | 25 MB |
| RTF | .rtf | 5 MB |
| Text | .c, .cpp, .css, .csv, .ini, .java, .log, .sql, .txt | 5 MB |
| Word | .doc, .docx, .docm | 25 MB |
| XLS | .xls, .xlsx, .xlsm | 5 MB |
| XML | .xml | 5 MB |

#### See Also

- [Search for Files](https://help.salesforce.com/s/articleView?id=experience.collab_files_searching.htm&release=264.0.0&type=5 "There are a few ways to find the file you’re looking for. You can search from the global header at the top of your browser. You can use a feed search. And you can use the files-specific search field on Files home.")