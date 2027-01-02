---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d10710f3938b1736e836cf590850b0a7bd8edc31f2f3f047f96042b776d1af82
title: AI in Tableau   and Data Usage
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/tableau/tableau_gai_data.md
canonical_url: https://help.tableau.com/current/tableau/en-us/tableau_gai_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f83e57c718f0bdc1319cf496a6c765447a1018f3c63dedbf7f5b7256c79b9907
description: Details what customer data each AI in Tableau feature sends to the generative AI model and how it is used.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# AI in Tableau and Data Usage

AI in Tableau is built on data. As a Tableau customer, it’s important for you to know what data is being used in the features where you’ve enabled AI.

This table lists both the Customer Data, which is data submitted by the Customer to our services as defined in our [Main Services Agreement (MSA)](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Salesforce_MSA.pdf), and the usage data, which is data relating to users’ interactions with Tableau.

Data submitted to a feature with AI in Tableau enabled may be used to improve your services and features or to develop new features that you can access without additional cost.

**Note**: The features in this list do not use global models, which are models that look for aggregated, anonymous trends across multiple Tableau Customers.

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>Product</b>
                            </td>
                            <td><b>Feature</b>
                            </td>
                            <td><b>Data Used</b>
                            </td>
                            <td><b>Generative AI Model Used</b>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud</td>
                            <td>
                        Tableau Agent in Pulse                        <p>Tableau Pulse insight summaries</p></td>
                            <td>
                                <p>The metric definition. This includes the measure, time dimension, aggregation, adjustable dimension filters, currency unit, and custom unit name.
                        </p>
                                <p>Data the customer provides in the Published Data Sources that are used to create Tableau Pulse metrics.
No Published Data Source metadata is used to enhance AI context.                      </p>
                                <p>Data the customer provides when creating metric  definitions in Tableau Pulse.</p>
                                <p>Statistical insights derived from a combination of the above data.</p>
                            </td>
                            <td>
                                <p>Azure OpenAI</p>
                                <p>(model support depends on region)</p>
                            </td>
                        </tr>
                        <tr>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>
                            </td>
                            <td>Tableau Agent in Tableau Studio - assisted authoring, including viz creation, calculations, Skills, and vibe-coded extensions</td>
                            <td>
                                <p>Questions or statements the customer types in the Tableau Agent chat.</p>
                                <p>Metadata descriptions of the data sources used with Tableau Agent, such as field names, data types, and calculation formulas.
</p>
                                <p>Results returned to the agent by Tableau MCP and local tools, such as data values from the data source. </p>
                                <p>
Workbook and extension content the agent reads or edits.
</p>
                                <p>Other content on the customer’s computer that the agent asks permission to access, such as files in the project directory. Anything the customer allows the agent to access can be sent to the model.</p>
                            </td>
                            <td>
                                <p><strong>Tableau Cloud: </strong>Anthropic models on AWS Bedrock, through the Einstein LLM Gateway</p>
                                <p>
<strong>Tableau Server: </strong>Custom Gateway (any model)
</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Server</td>
                            <td>Tableau Agent- assisted viz authoring</td>
                            <td>Questions the customer types in the Tableau Agent text box.
                        <p>Metadata descriptions of the data sources used with Tableau Agent</p><p>Fields in the data source including caption, description (used for viz generation only), role, field type, data type, default aggregation, calculation formulas, field table name, and placements of fields in the viz.</p><p>Data source metadata, such as ID or name, LUID, and valid calculation functions.</p><p>
A sampling of data (1000 unique values or less) from the data source used with Tableau Agent.
</p></td>
                            <td>
                                <p>Tableau Cloud: Azure OpenAI</p>
                                <p>Tableau Server: OpenAI, Azure OpenAI, Custom Gateway (any model)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Server</td>
                            <td>Tableau Agent - AI assisted color palettes in viz authoring in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td>
                            <td>
                                <p>The color palette description that the customer types into the text box.</p>
                                <p>
The color palette type (Categorical, Diverging, or Sequential).</p>
                            </td>
                            <td>
                                <p>Tableau Cloud: Azure Open AI</p>
                                <p>Tableau Server: OpenAI, Azure OpenAI, Custom Gateway (any model)
</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud, Tableau Server (version 2026.3 and later)</td>
                            <td>
                                <p>Tableau Agent in Dashboards - create dashboard summaries, insights, and answers questions about your data.</p>
                                <p><span class="note"><b>Note</b>: Tableau Agent in Dashboards in Tableau Server is currently in Beta.</span>
                                </p>
                            </td>
                            <td>
                                <p>Dashboard Overview:</p>
                                <ul>
                                    <li>
                                        <p>Image of the dashboard (as a base64 encoded string).</p>
                                    </li>
                                    <li>
                                        <p>Dashboard metadata. This includes dashboard title and the list of sheet metadata (sheet ID, sheet title, datasource LUID).</p>
                                    </li>
                                </ul>
                                <p>Dashboard Insights:</p>
                                <ul>
                                    <li>
                                        <p>Image of the dashboard (as a base64 encoded string).</p>
                                    </li>
                                    <li>
                                        <p>Data Guide outliers. This includes the list of dimension captions, formatted measure values, measure captions, and tooltips (if enabled by the author).</p>
                                    </li>
                                    <li>
                                        <p>Pulse insights. This includes insight text (measure and dimension names and values) and dashboard metadata, such as dashboard title and list of sheet metadata (sheet ID, sheet title, datasource LUID).</p>
                                    </li>
                                </ul>
                                <p>Dashboard Q&amp;A:</p>
                                <ul>
                                    <li>
                                        <p>Filter names and values that are applied to the dashboard. This can include categorical selections, numeric ranges, date ranges, wildcard patterns and the name of the sheet where it is applied.</p>
                                    </li>
                                    <li>
                                        <p>Datasource data such as table and column names, column data types, column descriptions, and table relationships (join definitions).</p>
                                    </li>
                                    <li>
                                        <p>Data values returned by queries. A small sample of field values are sent to the LLM to help it understand the data. The generated SQL then executes against the entire datasource.</p>
                                    </li>
                                </ul>
                            </td>
                            <td>
                                <p>Tableau Cloud: Anthropic models on AWS Bedrock, through the Einstein LLM Gateway</p>
                                <p>Tableau Server: OpenAI, Azure OpenAI, Custom Gateway (any model)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud, Tableau Server, Tableau Prep Builder</td>
                            <td>Tableau Agent - flow assistant in Tableau Prep</td>
                            <td>
                        Questions the customer types in the Tableau Agent text box.
                        <p>Feedback the customer submits through Tableau Agent.</p><p>Metadata descriptions of the data sources and flow steps used with Tableau Agent (such as fields in the data source and placements of fields in the flow).</p><p>Field names (not descriptions) and field data types</p><p>A sampling of data from the data source used with Tableau Agent.
No data is excluded from the data source.</p></td>
                            <td>
                                <p>Tableau Cloud: Azure OpenAI</p>
                                <p>Tableau Server: OpenAI, Azure OpenAI, Custom Gateway (any model)</p>
                            </td>
                        </tr>
                        <tr>
                            <td> Tableau Cloud, Tableau Server, Tableau Prep Builder</td>
                            <td>Tableau Agent - assisted calculation creation in Tableau Prep</td>
                            <td>
                        Questions the customer types in the Tableau Agent text box.

<p>Metadata for the Tableau Prep flow step that includes the calculated field (such as field names and data types).
</p></td>
                            <td>
                                <p>Tableau Cloud: Azure OpenAI</p>
                                <p>Tableau Server: OpenAI, Azure OpenAI, Custom Gateway (any model)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud</td>
                            <td>Tableau Catalog - draft descriptions for data sources, workbooks and tables

</td>
                            <td>Metadata descriptions of data assets (data sources, workbooks, and tables).
</td>
                            <td>Azure OpenAI</td>
                        </tr>
                    </tbody>
                </table>