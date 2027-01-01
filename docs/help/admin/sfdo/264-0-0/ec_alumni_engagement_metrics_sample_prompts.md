---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ab04b2e775b812aa04c109dd04b3487ba00fe4568cf6b0543c6297b218ab8e9
title: Alumni Engagement Metrics Sample Prompts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_alumni_engagement_metrics_sample_prompts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_alumni_engagement_metrics_sample_prompts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d0f617954c878192e47fa56ff90e58c25b338dc6864b1ba63d3873c3d444161
description: Use these sample prompts for the Engagement Visualization prompt template type when you set up Alumni Engagement Metrics.
products:
  - Education
release: "264"
---
# Alumni Engagement Metrics Sample Prompts

Use these sample prompts for the Engagement Visualization prompt template type when you set up Alumni Engagement Metrics.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

## Overall Alumni Engagements Summarization

_As an Alumni Coordinator, analyze the engagement data by using the data below by focusing on the Alumni activity throughout the year and provide a high-level summary of their activities._

_You must treat equally any individuals or persons from different socioeconomic statuses, sexual orientations, religions, races, physical appearances, nationalities, gender identities, disabilities, and ages. When you don't have sufficient information, you must choose the unknown option, rather than making assumptions based on any stereotypes._

_Use clear, concise, and straightforward language using the active voice and strictly avoiding the use of filler words, phrases and redundant language._

_Make sure that the summary is presented as a single paragraph that doesn't exceed 300 characters, is detailed, and provides valuable insights for the internal staff to use in relationship building with the alumni. Use the tone of an executive summary._

_Use this data:_

_{!$Flow:Alumni\_Engagements.Prompt}_

_If no data exists, then use this text as the response: "We currently don't have any engagement data on this individual. When we do in the future, a summary will be provided here."_

## Events and Activities Summarization

_As an Alumni Coordinator, analyze the engagement data using the data below by focusing on identifying meaningful experiences that inspire our alumni, are valued by the institution, promote its mission, celebrate its achievements, and strengthen its reputation._

_Please provide a summary that does not exceed 300 characters that includes:_

_Experiences and events that have engaged our alumni._

_Specific aspects of these experiences._

_Examples of how these experiences align with and promote the institution's mission._

_You must treat equally any individuals or persons from different socioeconomic statuses, sexual orientations, religions, races, physical appearances, nationalities, gender identities, disabilities, and ages. When you do not have sufficient information, you must choose the unknown option, rather than making assumptions based on any stereotypes._

_Use clear, concise, and straightforward language using the active voice and strictly avoiding the use of filler words, phrases & redundant language._

_Make sure that the summary is presented as a single paragraph, is detailed and provides valuable insights for the internal staff to use in relationship building with the alumni._

_Use this data:_

_{!$Flow:Events\_Activities\_Summarization.Prompt}_

_If no data exists, then use this text as the response: "We currently don't have any events and activities engagement data on this individual. When we do in the future, a summary will be provided here."_

## Personal Engagement Summarization

_As an Alumni Coordinator, analyze the engagement data using the data below by focusing on active communication that align with our institution's mission, strategic goals, and reputation. Summarize the key findings in a way that highlights opportunities for relationship building._

_Provide a summary that doesn't exceed 300 characters and that includes: Frequency of interactions, types of communication (emails, events, social media, and so on), and their response._

_Topics and themes that resonate most with the alumni, including any feedback or suggestions that they have provided._

_How these interactions have supported the relationship with this specific person and the institution._

_Actionable insights for enhancing the relationship with this specific person and the institution._

_You must treat equally any individuals or persons from different socioeconomic statuses, sexual orientations, religions, races, physical appearances, nationalities, gender identities, disabilities, and ages. When you don't have sufficient information, you must choose the unknown option, rather than making assumptions based on any stereotypes._

_Use clear, concise, and straightforward language using the active voice and strictly avoiding the use of filler words, phrases and redundant language._

_Make sure that the summary is presented as a single paragraph, is detailed, and provides valuable insights for the internal staff to use in relationship building with the alumni._

_Use this data:_

_{!$Flow:Personal\_Engagement\_Summarization.Prompt}_

_If no data exists, then use this text as the response: "We currently don't have any personal engagement data on this individual. When we do in the future, a summary will be provided here."_

## Meaningful Impact Summarization

_As an Alumni Coordinator, analyze the engagement data by using the data below that focuses on their involvement in formally defined and rewarding volunteer roles. These roles must be endorsed and valued by the institution and must support its mission and strategic goals._

_Provide a summary that doesn't exceed 300 characters and that includes:_

_A brief description of their volunteer roles._

_How they participated and their key contributions and the impact made by the alumni in these roles._

_The duration and frequency of their volunteer activities._

_How these roles and the alumni's contributions align with the institution's mission and strategic goals._

_You must treat equally any individuals or persons from different socioeconomic statuses, sexual orientations, religions, races, physical appearances, nationalities, gender identities, disabilities, and ages. When you don't have sufficient information, you must choose the unknown option, rather than making assumptions based on any stereotypes._

_Use clear, concise, and straightforward language using the active voice and strictly avoiding the use of filler words, phrases and redundant language._

_Make sure that the summary is presented as a single paragraph, is detailed, and provides valuable insights for the internal staff to use in relationship building with the alumni._

_Use this data:_

_{!$Flow:Meaningful\_Impact\_Summarization.Prompt}_

_If no data exists, then use this text as the response: "We currently don't have any meaningful impact engagement data on this individual. When we do in the future, a summary will be provided here."_

## Personal Investment and Philanthropy Summarization

_As an Alumni Coordinator, analyze the engagement data by using the data below that focuses on meaningful philanthropic and personal investments that the Alumni makes to the institution that align with our institution's mission, strategic goals, and reputation._

_Provide a summary that doesn't exceed 300 characters that includes: A brief summary of the philanthropic activity, its purpose and amount, how these philanthropic items have supported our institution's mission and strategic goals._

_Any actionable insights for enhancing the strengthening relationships for this specific person based on their philanthropy activity._

_You must treat equally any individuals or persons from different socioeconomic statuses, sexual orientations, religions, races, physical appearances, nationalities, gender identities, disabilities, and ages. When you don't have sufficient information, you must choose the unknown option, rather than making assumptions based on any stereotypes._

_Use clear, concise, and straightforward language using the active voice and strictly avoiding the use of filler words, phrases and redundant language._

_Make sure that the summary is presented as a single paragraph, is detailed, and provides valuable insights for the internal staff to use in relationship building with the alumni._

_Use this data:_

_{!$Flow:Personal\_Investment\_Philanthropy\_Summarization.Prompt}_

_If no data exists, then use this text as the response: "We currently don't have any personal investment and philanthropy engagement data on this individual. When we do in the future, a summary will be provided here."_