---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 838078eedf44d371f4b25a21c7b685ac55f1ddba3e80015966261678fd252e2c
title: Configure Community Page Components for Advertising Sales Management Self-Care Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_selfcare_community_pages_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_selfcare_community_pages_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50890aa49b630070df362152b62cb33523da2466052eaa27bc96ded68581add0
description: To create your community pages in Advertising Sales Management Self-Care, configure the appropriate components in the page layout in the Digital Experience Portal.
products:
  - Media
release: "264"
---
# Configure Community Page Components for Advertising Sales Management Self-Care Pages

To create your community pages in Advertising Sales Management Self-Care, configure the appropriate components in the page layout in the Digital Experience Portal.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

## Home Page

Here are the suggested components for the Advertising Sales Management Self-Care Home page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

Ensure that **Show Hero** is disabled in the Theme Settings.

For the Content Header, drag and drop the following components:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e73">
              <p style="margin-bottom:0;">Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e79">
              <p style="margin-bottom:0;">Audience</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e73 ">
              <p style="margin-bottom:0;">asmSelfCareHomePageHero</p>
            </td>

            <td data-label="Audience" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e79 ">
              <p style="margin-bottom:0;">Guest Audience (User.alias = guest)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e73 ">
              <p style="margin-bottom:0;">sfiAdsCampaignPerformanceDashboard</p>
            </td>

            <td data-label="Audience" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e79 ">
              <p style="margin-bottom:0;">Logged In Audience (Agent Audience OR Advertiser
                Audience)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e73 ">
              <p style="margin-bottom:0;">asmSelfCAreHomePageCard</p>
            </td>

            <td data-label="Audience" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e79 ">
              <p style="margin-bottom:0;">Guest Audience (User.alias = guest)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e73 ">
              <p style="margin-bottom:0;">asmSelfCAreHomePageCreateAccountCard</p>
            </td>

            <td data-label="Audience" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e79 ">
              <p style="margin-bottom:0;">Guest Audience (User.alias = guest)</p>
            </td>

          </tr>
        </tbody>
      </table>

For the Template Footer, drag asmSelfCareFooterCard into the page layout.

## How It Works Page

Here are suggested components for the Advertising Sales Management Self-Care How it Works page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e175">
              <p style="margin-bottom:0;">Field</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e181">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e175 ">
              <p style="margin-bottom:0;">Page Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e181 ">
              <p style="margin-bottom:0;">asm how it works</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e175 ">
              <p style="margin-bottom:0;">API Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e181 ">
              <p style="margin-bottom:0;">asm_how_it_works__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e175 ">
              <p style="margin-bottom:0;">Page Access</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e181 ">
              <p style="margin-bottom:0;">Public</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e175 ">
              <p style="margin-bottom:0;">Flexible Standard</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e181 ">
              <p style="margin-bottom:0;">Layout</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e175 ">
              <p style="margin-bottom:0;">Theme Layout</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e181 ">
              <p style="margin-bottom:0;">ASM How It Works</p>
            </td>

          </tr>
        </tbody>
      </table>

For the Hero setup:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e284">
              <p style="margin-bottom:0;">Field or Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e290">
              <p style="margin-bottom:0;">Values</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e284 ">
              <p style="margin-bottom:0;">Background</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e290 ">
              <p style="margin-bottom:0;">rgb (12, 19, 43); clear the image</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e284 ">
              <p style="margin-bottom:0;">Layout</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e290 ">
              <p style="margin-bottom:0;">set max hero width; align Center</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d43074e284 ">
              <p style="margin-bottom:0;">Content</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e290 ">
              <p style="margin-bottom:0;">Show caption text: true</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e290 ">
              <p style="margin-bottom:0;">Text: How It Works</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e290 ">
              <p style="margin-bottom:0;">Caption Text color: rgb (255, 255, 255)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e290 ">
              <p style="margin-bottom:0;">Show subtitle text: true</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e290 ">
              <p style="margin-bottom:0;">Subtitle text: Lorem ipsum dolor sit amet, consectetur
                adipisicing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam,quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo
                consequat</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e290 ">
              <p style="margin-bottom:0;">Subtitle Text color: rgb (255, 255, 255)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e284 ">
              <p style="margin-bottom:0;">Primary Button</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e290 ">
              <p style="margin-bottom:0;">Disabled</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e284 ">
              <p style="margin-bottom:0;">Secondary Button</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e290 ">
              <p style="margin-bottom:0;">Disabled</p>
            </td>

          </tr>
        </tbody>
      </table>

Drag and drop asmSelfCareHowItWorksStepsCard in Column 1, and asmSelfCareFooterCard in Template Footer.

## Success Stories Page

Here are the suggested components for the Advertising Sales Management Self-Care Success Stories page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e447">
              <p style="margin-bottom:0;">Field</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e453">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e447 ">
              <p style="margin-bottom:0;">Page Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e453 ">
              <p style="margin-bottom:0;">asm success stories</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e447 ">
              <p style="margin-bottom:0;">API Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e453 ">
              <p style="margin-bottom:0;">asm_success_stories__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e447 ">
              <p style="margin-bottom:0;">Page Access</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e453 ">
              <p style="margin-bottom:0;">Public</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e447 ">
              <p style="margin-bottom:0;">Flexible Standard</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e453 ">
              <p style="margin-bottom:0;">Layout</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e447 ">
              <p style="margin-bottom:0;">Theme Layout</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e453 ">
              <p style="margin-bottom:0;">ASM Success Stories</p>
            </td>

          </tr>
        </tbody>
      </table>

For the Hero setup:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e556">
              <p style="margin-bottom:0;">Field or Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e562">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e556 ">
              <p style="margin-bottom:0;">Background</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e562 ">
              <p style="margin-bottom:0;">rgb (12, 19, 43); clear the image</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e556 ">
              <p style="margin-bottom:0;">Layout</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e562 ">
              <p style="margin-bottom:0;">set max hero width; align Center</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d43074e556 ">
              <p style="margin-bottom:0;">Content</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e562 ">
              <p style="margin-bottom:0;">Show caption text: true</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e562 ">
              <p style="margin-bottom:0;">Text: Our 349 Happy Customers</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e562 ">
              <p style="margin-bottom:0;">Caption Text color: rgb (255, 255, 255)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e562 ">
              <p style="margin-bottom:0;">Show subtitle text: true</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e562 ">
              <p style="margin-bottom:0;">Subtitle text: Lorem ipsum dolor sit amet, consectetur
                adipisicing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam,quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo
                consequat.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e562 ">
              <p style="margin-bottom:0;">Subtitle Text color: rgb (255, 255, 255)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e556 ">
              <p style="margin-bottom:0;">Primary Button</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e562 ">
              <p style="margin-bottom:0;">Disabled</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e556 ">
              <p style="margin-bottom:0;">Secondary Button</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e562 ">
              <p style="margin-bottom:0;">Disabled</p>
            </td>

          </tr>
        </tbody>
      </table>

Drag and drop asmSelfCareHomePageCreateAccountCard in Column 1, and asmSelfCareFooterCard in Template Footer.

## FAQ Page

Here are the suggested components for the Advertising Sales Management Self-Care FAQ page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e719">
              <p style="margin-bottom:0;">Field</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e725">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e719 ">
              <p style="margin-bottom:0;">Page Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e725 ">
              <p style="margin-bottom:0;">asm faq</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e719 ">
              <p style="margin-bottom:0;">API Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e725 ">
              <p style="margin-bottom:0;">asm_faq__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e719 ">
              <p style="margin-bottom:0;">Page Access</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e725 ">
              <p style="margin-bottom:0;">Public</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e719 ">
              <p style="margin-bottom:0;">Flexible Standard</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e725 ">
              <p style="margin-bottom:0;">Layout</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e719 ">
              <p style="margin-bottom:0;">Theme Layout</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e725 ">
              <p style="margin-bottom:0;">ASM FAQ</p>
            </td>

          </tr>
        </tbody>
      </table>

For the Hero setup:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e828">
              <p style="margin-bottom:0;">Field or Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e834">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e828 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e834 ">
              <p style="margin-bottom:0;">Search</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e828 ">
              <p style="margin-bottom:0;">Background</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e834 ">
              <p style="margin-bottom:0;">rgb (12, 19, 43); clear the image</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e828 ">
              <p style="margin-bottom:0;">Layout</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e834 ">
              <p style="margin-bottom:0;">set max hero width: false [55,43]; align
                Center</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d43074e828 ">
              <p style="margin-bottom:0;">Content</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e834 ">
              <p style="margin-bottom:0;">Show caption text: true</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e834 ">
              <p style="margin-bottom:0;">Text: How can I help you?</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e834 ">
              <p style="margin-bottom:0;">Caption Text color: rgb (255, 255, 255)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e834 ">
              <p style="margin-bottom:0;">show title text: true</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e834 ">
              <p style="margin-bottom:0;">Title Text: consequat</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e834 ">
              <p style="margin-bottom:0;">Title Text color: rgba (0, 0, 0, 0.8)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e828 ">
              <p style="margin-bottom:0;">Search Placeholder Text</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e834 ">
              <p style="margin-bottom:0;">Hilton-United</p>
            </td>

          </tr>
        </tbody>
      </table>

Drag and drop asmSelfCareFQCard and asmSelfCareHomePageCreateAccountCard in Column 1, and asmSelfCareFooterCard in Template Footer.

## Advertisers Page

Here are the suggested components for the Advertising Sales Management Self-Care Advertisers page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e992">
              <p style="margin-bottom:0;">Field/Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e998">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field/Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e992 ">
              <p style="margin-bottom:0;">Page Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e998 ">
              <p>asm advertisers</p>
              <p style="margin-bottom:0;">Audience: Agent</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field/Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e992 ">
              <p style="margin-bottom:0;">API Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e998 ">
              <p style="margin-bottom:0;">asm_advertisers__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field/Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e992 ">
              <p style="margin-bottom:0;">Page Access</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e998 ">
              <p style="margin-bottom:0;">Requires Login</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field/Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e992 ">
              <p style="margin-bottom:0;">Component</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e998 ">
              <p style="margin-bottom:0;">ASMSLAdvertisersForAgency</p>
            </td>

          </tr>
        </tbody>
      </table>

Select Flexible Standard Layout.

## Media Plans Page

Here are the suggested components for the Advertising Sales Management Self-Care Media Plan page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1096">
              <p style="margin-bottom:0;">Field or Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1102">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1096 ">
              <p style="margin-bottom:0;">Page Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1102 ">
              <p style="margin-bottom:0;">asm media plans</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1096 ">
              <p style="margin-bottom:0;">API Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1102 ">
              <p style="margin-bottom:0;">adm_media_plans__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1096 ">
              <p style="margin-bottom:0;">Page Access</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1102 ">
              <p style="margin-bottom:0;">Requires Login</p>
            </td>

          </tr>
        </tbody>
      </table>

Under the Theme Settings, set **Show Hero** to False, and remove the Footer component, if present.

Set the following audiences for the specified components.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1180">
              <p style="margin-bottom:0;">Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1186">
              <p style="margin-bottom:0;">Audience</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1180 ">
              <p style="margin-bottom:0;">ASMSLMyMediaPlansForAgent</p>
            </td>

            <td data-label="Audience" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1186 ">
              <p style="margin-bottom:0;">Agent</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1180 ">
              <p style="margin-bottom:0;">ASMSLMyMediaPlansForAdvertiser</p>
            </td>

            <td data-label="Audience" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1186 ">
              <p style="margin-bottom:0;">Advertiser</p>
            </td>

          </tr>
        </tbody>
      </table>

## Advertiser Campaigns Page

Here are the suggested components for the Advertising Sales Management Self-Care Advertiser Campaigns page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1248">
              <p style="margin-bottom:0;">Field or Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1254">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1248 ">
              <p style="margin-bottom:0;">Page Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1254 ">
              <p style="margin-bottom:0;">asm advertiser campaigns</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1248 ">
              <p style="margin-bottom:0;">API Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1254 ">
              <p style="margin-bottom:0;">asm_advertiser_campaigns__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1248 ">
              <p style="margin-bottom:0;">Page Access</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1254 ">
              <p style="margin-bottom:0;">Requires Login</p>
            </td>

          </tr>
        </tbody>
      </table>

Under the Theme Settings, set **Show Hero** to False, and remove the Footer component, if present.

Set the recordid {!advertiser} for the ASMSLAdvertiserMediaPlans component.

## Quote Detail Page

Here are the suggested components for the Advertising Sales Management Self-Care Quote Details page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1340">
              <p style="margin-bottom:0;">Field or Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1346">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1340 ">
              <p style="margin-bottom:0;">Page Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1346 ">
              <p style="margin-bottom:0;">Quote Detail</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1340 ">
              <p style="margin-bottom:0;">URL</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1346 ">
              <p>/media-plan/:recordId(/:recordName)</p>
              <p style="margin-bottom:0;">Change the
                Base URL to <strong class="uicontrol">media-plan</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1340 ">
              <p style="margin-bottom:0;">API Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1346 ">
              <p style="margin-bottom:0;">Quote_Detail__c</p>
            </td>

          </tr>
        </tbody>
      </table>

Click **New Page**, and select **Quote** under **Object Pages**, and then click **Create**.

Delete the existing Record Header and Information component.

Under Content, set the recordId {!recordId} for the ASMSLMediaDetailParent.

## Account Detail Page

Here are the suggested components for the Advertising Sales Management Self-Care Account Detail page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1451">
              <p style="margin-bottom:0;">Field or Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1457">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1451 ">
              <p style="margin-bottom:0;">Page Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1457 ">
              <p style="margin-bottom:0;">Account Detail</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1451 ">
              <p style="margin-bottom:0;">URL</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1457 ">
              <p style="margin-bottom:0;">/account/recordId{/:recordName)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1451 ">
              <p style="margin-bottom:0;">API Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1457 ">
              <p style="margin-bottom:0;">Account_Detail__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1451 ">
              <p style="margin-bottom:0;">Page variation</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1457 ">
              <p style="margin-bottom:0;">Account detail</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1451 ">
              <p style="margin-bottom:0;">Content Layout</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1457 ">
              <p style="margin-bottom:0;">2 columns, 2:1 ratio</p>
            </td>

          </tr>
        </tbody>
      </table>

Click **New Page**, and select **Quote** under **Object Pages**, and then click **Create**.

Delete the existing Record Header and Information component.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1574">
              <p style="margin-bottom:0;">Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1580">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1574 ">
              <p style="margin-bottom:0;">Content Header</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1580 ">
              <p>ASMSLAdvertiserDetailHero</p>
              <p style="margin-bottom:0;">recordId:
                {!recordId}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1574 ">
              <p style="margin-bottom:0;">Content</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1580 ">
              <p>ASMSLAdvertiserDetailParent</p>
              <p style="margin-bottom:0;">recordId:
                {!recordId}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1574 ">
              <p style="margin-bottom:0;">Sidebar</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1580 ">
              <p>ASMSLAdvertiserDetailDTRs</p>
              <p style="margin-bottom:0;">recordId:
                {!recordId}</p>
            </td>

          </tr>
        </tbody>
      </table>

## Login Page

Here are the suggested components for the Advertising Sales Management Self-Care Login page.

Navigate to **Images** under **Theme**, and set the **Company Logo** and the **Background Image**.

Remove the Community Logo.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1684">
              <p style="margin-bottom:0;">Component or Field</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1690">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component or Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1684 ">
              <p style="margin-bottom:0;">Rich Content Editor</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1690 ">
              <p style="margin-bottom:0;">Log In to Continue (Bold, 16px)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component or Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1684 ">
              <p style="margin-bottom:0;">Login Form Self Register URL</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1690 ">
              <p style="margin-bottom:0;">/s/asm-create-account</p>
            </td>

          </tr>
        </tbody>
      </table>

## Check Password Login Page

Here are the suggested components for the Advertising Sales Management Self-Care Check Password Login page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1753">
              <p style="margin-bottom:0;">Field or Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1759">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1753 ">
              <p style="margin-bottom:0;">Rich Content 1</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1759 ">
              <p>Success_SL Image</p>
              <p style="margin-bottom:0;">Email Sent</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1753 ">
              <p style="margin-bottom:0;">Rich Content 2</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1759 ">
              <p style="margin-bottom:0;">Instructions to reset your password have been successfully
                sent to your registered email.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1753 ">
              <p style="margin-bottom:0;">Rich Content 3</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1759 ">
              <p style="margin-bottom:0;">Continue to login. (Bold; colored background)</p>
            </td>

          </tr>
        </tbody>
      </table>

## Account Management Page

Here are the suggested components for the Advertising Sales Management Self-Care Account Management page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1839">
              <p style="margin-bottom:0;">Field or Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1845">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1839 ">
              <p style="margin-bottom:0;">Page Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1845 ">
              <p style="margin-bottom:0;">asm account management</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1839 ">
              <p style="margin-bottom:0;">API Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1845 ">
              <p style="margin-bottom:0;">asm_account_management__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1839 ">
              <p style="margin-bottom:0;">URL</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1845 ">
              <p style="margin-bottom:0;">/account-management</p>
            </td>

          </tr>
        </tbody>
      </table>

Click **New Community Page**. Navigate to **Account Management** under **Standard Page**, and click **Next**.

Delete the existing components, and load the AsmSelfCareAccountMgmtParent content with the recordId {!recordId}.

## Create Account Page

Here are the suggested components for the Advertising Sales Management Self-Care Create Account page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1940">
              <p style="margin-bottom:0;">Field or Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e1946">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1940 ">
              <p style="margin-bottom:0;">Page Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1946 ">
              <p style="margin-bottom:0;">asm create account</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1940 ">
              <p style="margin-bottom:0;">API Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1946 ">
              <p style="margin-bottom:0;">asm_create_account__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1940 ">
              <p style="margin-bottom:0;">Page Access</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e1946 ">
              <p style="margin-bottom:0;">Public</p>
            </td>

          </tr>
        </tbody>
      </table>

Select **Flexible Standard Layout**.

Set up the ASMSL/UserRegistration/English component with aSMSLUserRegistrationEnglish.

## Create Media Plan Page

Here are the suggested components for the Advertising Sales Management Self-Care Create Account page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e2032">
              <p style="margin-bottom:0;">Field or Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43074e2038">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e2032 ">
              <p style="margin-bottom:0;">Page Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e2038 ">
              <p style="margin-bottom:0;">asm create media plan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e2032 ">
              <p style="margin-bottom:0;">API Name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e2038 ">
              <p style="margin-bottom:0;">asm_create_media_plan__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e2032 ">
              <p style="margin-bottom:0;">Page Access</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d43074e2038 ">
              <p style="margin-bottom:0;">Requires Login</p>
            </td>

          </tr>
        </tbody>
      </table>

Select **Flexible Standard Layout**.

Set up the ASMSL/CreateConfigureMediaPlan/English component with aSMSLCreateConfigureMediaPlanEnglish.