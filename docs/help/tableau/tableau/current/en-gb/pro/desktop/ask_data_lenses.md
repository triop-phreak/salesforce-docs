---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18a37e25e9a8f22981e624de9e407c79b3de83734564077067369ea30e977710
title: Create Lenses that Focus Ask Data for Specific Audiences
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/ask_data_lenses.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/ask_data_lenses.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70e4595b0f392abf480180cd8dbbbd1de6dc300884f3d46b702b911ace88ccd0
description: Important changes for Ask Data and Metrics
products:
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Create Lenses that Focus Ask Data for Specific Audiences

**Important changes for Ask Data and Metrics**

Tableau's Ask Data and Metrics features were retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2. With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau AI and Tableau Pulse are reimagining the data experience.](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-gpt)

Most people don’t need information from an entire data source but instead want data visualisations relevant to their job function, like sales, marketing or support. To optimise Ask Data for different audiences like these, Tableau authors create separate Ask Data _lenses_, which query a selected subset of fields. For the selected fields, authors can specify synonyms for field names and values, reflecting terms the lens audience uses in common language (for example, "SF" for "San Francisco"). Lens authors then customise the recommended visualisations that appear below the Ask Data query box, which provide answers to users with a single click.

**Note:** Ask Data lenses can be created only for data sources published separately from a Tableau site. Lenses can't be created for data sources embedded in workbooks or those with a virtual connection.

## Create or configure a lens page on your Tableau site

On your Tableau site, each lens has a separate page where users can query Ask Data and authors can configure lens fields, synonyms and suggested questions.

![An Ask Data lens](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_lens_page.png)

A lens page on a Tableau site

1. To create a lens page on your Tableau site, go to a data source page, and choose New > Ask Data Lens.
    
    To configure an existing lens, go to the lens page on your site. (From an Ask Data object in a dashboard, you can click the pop-up menu in the upper corner and choose Go to Lens Page.)
2. If you're creating a new lens, enter a name, description and project location, and then click Publish Lens.
3. At the top of the Fields pane at left, click the pencil icon. Then select the relevant fields for lens users, and click Save.
    
    ![An Ask Data lens with the number of fields highlighted.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_lens_fields.png)
4. On the left, hover over individual tables or fields, and click on the pencil icon:
    
    ![A list of fields with the edit icon next to one value.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_synonyms.png)
    
    Then do any of the following:
    
    - Provide a more representative name by clicking on the pencil icon to the right.
        
        ![Field details with an edit icon.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_rename.png)
    - Add common synonyms for field names and values that lens users may enter in their queries. For detailed instructions, see [Add Synonyms for Ask Data](https://help.tableau.com/current/pro/desktop/en-gb/ask_data_synonyms.htm).
    - Edit descriptions that appear when users hover over fields.

## Change the list of recommended visualisations

To address common queries from lens users, you can customise the recommended visualisations that appear below the query box.

### Add or replace a recommended visualisation

1. Enter a query into the text box, and press Enter or Return.
2. After the visualisation appears, from the pin icon in the toolbar, choose either Pin to Recommended Visualisations or Replace Recommendation.
    
    ![Dropdown menu with two options: "Pin to recommended visualisations" and "Replace recommendation".](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_pin_recommended.png)
3. For a new recommendation, enter a name and choose the section in which you want it to appear. For a replacement recommendation, choose the existing one you want to overwrite.

### Edit section titles and recommendation names, or delete recommendations

- To edit a section title, click the pencil icon ![Pencil icon.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_edit_pencil.png) to the right of the title.
- To change the name of a recommendation, hover over it and click the pencil icon ![Pencil icon.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_edit_pencil.png). To delete a recommendation, click the X.
    
    ![Recommended visualisations](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_lens_questions.png)

## Add an Ask Data lens to a dashboard

On a dashboard, you can add an Ask Data object that lets users query a published data source via a lens on your Tableau site.

1. While editing a dashboard in Tableau Cloud or Tableau Server, drag the Ask Data object to the canvas.
    
    **Note:** In Tableau Desktop, you can also drag an Ask Data object to the canvas for placement purposes. But to select a lens, you will need publish to Tableau Cloud or Tableau Server and edit the object there.
2. ![The objects area with Ask Data emphasised.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_extension_to_canvas.png)
3. Select a published data source previously connected to the workbook.
4. To use an existing lens, select it and click Use Lens.
    
    Or, to create a new lens, do one of the following:
    
    - If there are no lenses for the data source, click Go to Data Source Page.
    - If lenses already exist, click the data source name at the bottom of the dialog.
5. (New lenses only) Complete the steps in [Create or configure a lens page on your Tableau site](#Create).
6. Under Toolbar Options for Lens Users, select the buttons you want available to users.
    - Add Visualisation to Pins lets users [add to the Recommended Visualisations list](#Change), which appears just below the query box.
    - Publish as Workbook lets users [save visualisations as workbook sheets](https://help.tableau.com/current/pro/desktop/en-gb/ask_data_share.htm#Save) to their Tableau site.
    - Share Visualisation lets users [share via email, Slack or a link](https://help.tableau.com/current/pro/desktop/en-gb/ask_data.htm#Share).
        
        In the lens, the publish (save icon), pin and share options appear in the upper right corner:
        
        ![Save, Pin and Share options highlighted in the Ask Data toolbar.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_toolbar_options.png)
7. (New lenses only) After you finish creating the lens, return to the Lens object in your dashboard and click Refresh. Then select the new lens, and click Use Lens.

## Apply a different lens to an Ask Data dashboard object

1. From the pop-up menu at the top of the object, choose Configure.
    
    ![Portion of a viz with the Ask Data configure option highlighted.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_dashboard_configure.png)
2. Go to [Add an Ask Data lens to a dashboard](#Add), and repeat steps 2 onward.

## Change a lens name, description or project location

1. Navigate to the lens page on Tableau Cloud or Tableau Server.
2. To the right of the lens name at the top of the page, click the three dots (...), and choose Edit Workbook.
3. Click Edit Lens Details.

## See how people use Ask Data with a lens

For data source owners and lens authors, Ask Data provides a dashboard that reveals the most popular queries and fields, the number of visualisation results that users clicked and other helpful information. Filters let you narrow data down to specific users and time ranges. These stats help you further optimise a lens to increase the success of your users.

**Note:** If you use Tableau Server, you can access this data in the Tableau Server Repository to create custom dashboards.

1. In Tableau Server or Tableau Cloud, navigate to a lens page.
2. To the left of the Ask Data text box, click on the "Ask Data tips" icon.
    
    ![Hovered over information icon showing the Ask Data tips tooltip.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_tips_button.png)
3. In the lower-left corner of the tips dialog, click Usage Analytics.

## Let users email you questions about a lens

As a lens owner, you can allow users to email you with questions about data structure, expected results and more. This option is on by default, but you can turn it off using the steps below.

1. In Tableau Server or Tableau Cloud, navigate to a lens page.
2. To the left of the Ask Data text box, click on the "i" shown above in [See how people use Ask Data with a lens](#See).
3. At the bottom of the tips dialog, click on the eye icon next to "Contact the Lens Author" to enable or disable feedback.
    
    ![Optimise for Ask Data dialog with the eye icon highlighted to shown the option to show or hide the option to contact the lens author.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_disable_feedback.png)

## Permissions for publishing and viewing lenses

For Ask Data objects in dashboards, no change to permissions should be required: by default, existing workbook authors can create lenses, and existing dashboard audiences can view them. But for reference, here's a detailed outline of required lens permissions for both dashboards and direct access via a data source page.

To create and publish a lens, a user needs:

- The Creator or Explorer user role
- Lens Creation permission for the data source (inherited by default from the Connect permission)
- Write permission for the parent project to which the lens is published

To access and interact with a published lens, a user needs:

- The Viewer role or above
- Connect permission for the data source
- View permission for the lens

**Note:** By default, lens permissions like View reflect a project's permissions for workbooks. If Tableau administrators want to change default lens permissions, they can do so either individually for each project, or in bulk using the permissions API.