---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 937b2287f4624bd4fc414de314fb9fd6b5a0c08e61e5cab20ca8568c865a3c03
title: Set Up the Marketing Assistant App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_assist_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_assist_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1f5e6e51b8739aaccc3ebe8ab3c7e9aadf7c9aee685b2dbd4799003126ec854
description: The Marketing Assistant app displays a high-level overview of your marketing data. If you’re using voice commands, you configure the top KPIs and goals and define filters.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up the Marketing Assistant App

The Marketing Assistant app displays a high-level overview of your marketing data. If you’re using voice commands, you configure the top KPIs and goals and define filters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d36624e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d36624e38 ">To install Marketplace apps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36624e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To interact with the Marketing Assistant app using voice, you need:

- An Amazon Alexa account
- An Alexa device

1. Install the Marketing Assistant app.
    1. In Marketing Cloud Intelligence, on the Marketplace tab, select **Apps**.
    2. Select the app, and click **Get it Now**.
2. Pair an Alexa device.
    1. Follow the instructions on the screen.
        
        If you don’t want to interact with voice, click **Next** to skip this step. If you change your mind and want to use voice commands, you can change the settings in the app.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
        
        Note You must have the [Marketing Assistant Skill](https://www.amazon.com/dp/B083C1257T/ref=sr_1_1?qid=1577801079&rnid=13727922011&s=alexa-skills&sr=1-1) enabled in your Alexa account. If you’re using an Alexa device in a different language, select your target language by clicking **Change Language**. For example, change the language to Spanish. After you change the language, the passphrase now appears in the selected language and you can communicate with the Alexa device in your target language.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
        
        Note The app still appears in English, but you can ask the device questions in your target language.
    2. Click **Next**.
3. Configure top KPIs and goals.
    
    On the Assistant Training page, configure the top KPIs and their goals. Define which KPIs you can track and how you pronounce their names. By default, Marketing Cloud Intelligence displays the eight-most used KPIs in your workspace.
    
    1. Add or remove KPIs.
    2. To change the order of the questions asked, move the cards.
    3. To set a goal for the KPI, click **Set Goal** and then set a period and enter a value. For example, over or under 1,000 impressions.
    4. Click **Next**.
4. Define filters.
    
    A filter controls what users can access. You can define up to three filters using any dimension in the workspace. For example, you can show data only for a specific campaign or site.
5. To complete the installation, click **Install**.

Installing the Marketing Assistant app creates these underlying entities.

- Einstein Marketing Insights Bots - the app creates bots for any of the top KPIs that can be used as Insights Bots.
- Goals - One goal is created for each goal that was set in the top KPIs