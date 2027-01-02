---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2299c0bfba18635c5c8377c6cb3cd5dd560b46543d53e47ab9d20c5462a5e75e
title: AI in Tableau and the Einstein Trust Layer
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/tableau/tableau_gai_einstein_trust_layer.md
canonical_url: https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust_layer.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 136c7cf36b96cb23a8032c65656ba61dfce8f4af9d39fa4e07b91d565af6b00a
description: Details the six Einstein Trust Layer security controls protecting customer data in Tableau Cloud AI features.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# AI in Tableau and the Einstein Trust Layer

> [!WARNING]
> 
> As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

Trusting generative AI with your company secrets and your customer data while balancing the benefits of generative AI is still a challenge today. The Einstein Trust Layer is a secure AI architecture, built into the Salesforce platform. It is a set of agreements, security technology, and data and privacy controls used to keep your company safe while you explore generative AI solutions.

AI in Tableau is built on top of the Einstein Trust Layer and inherits all of its security, governance, and Trust capabilities.

<table style="width: auto;" class="table--stripes">
                    <colgroup><col style="width: 158px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/tableau/en-us/Img/trust_layer_zero_data_retention_GAI.png" alt="Zero data retention">
                                </p>
                            </td>
                            <td>
                                <p><b>Zero-Data Retention Policy</b>
                                </p>
                                <p>Your data isn’t retained by third-party LLMs. We partner with Open AI and Azure Open AI to enforce the zero-data retention policy.</p>
                                <ul>
                                    <li>
                                        <p>No data is used for LLM model training or product improvements.</p>
                                    </li>
                                    <li>
                                        <p>No data is retained outside of Tableau.</p>
                                    </li>
                                    <li>
                                        <p>No human being looks at data sent to the LLM.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/tableau/en-us/Img/trust_layer_secure_data_retrieval_GAI.png" alt="Secure data retrieval">
                            </td>
                            <td>
                                <p><b>Dynamic Grounding with Secure Data Retrieval</b>
                                </p>
                                <ul>
                                    <li>
                                        <p>Relevant information from your Tableau data is merged with the prompt to provide context.</p>
                                    </li>
                                    <li>
                                        <p>Secure data retrieval of Tableau data for grounding the prompt based on the permissions of the user executing the prompt.</p>
                                    </li>
                                    <li>
                                        <p>Secure data retrieval preserves in place all standard Tableau  role-based controls for user permissions and field-level security when merging grounding data from your Tableau data source.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/tableau/en-us/Img/trust_layer_prompt_defense_GAI.png" alt="Prompt defense">
                            </td>
                            <td>
                                <p><b>Prompt Defense</b>
                                </p>
                                <ul>
                                    <li>
                                        <p>System policies help limit hallucinations and decrease the likelihood of unintended or harmful outputs by the LLM.</p>
                                    </li>
                                    <li>
                                        <p>The LLM doesn't perform any calculations to generate an analytical answer.</p>
                                    </li>
                                    <li>
                                        <p>System policies can vary for different generative AI features and use cases.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/tableau/en-us/Img/trust_layer_data_masking_GAI.png" alt="Data masking">
                            </td>
                            <td>
                                <p><b>Pattern-based Data Masking</b>
                                </p>
                                <ul>
                                    <li>
                                        <p>Sensitive data can be detected and masked before sending the prompt to the LLM.</p>
                                    </li>
                                    <li>
                                        <p>Data masking supports multiple regions and languages.</p>
                                    </li>
                                </ul>
                                <p>For more information see <a href="https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm#data-masking-and-privacy-in-tableau-agent" target="_blank">Data Masking and Privacy in Tableau Agent</a>. For more information about data masking in general, see <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_lang_region.htm&amp;type=5" target="_blank">Einstein Trust Layer Region Language Support</a> and <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_mask_select.htm&amp;type=5" target="_blank">Select What Data to Mask</a> in the Salesforce help.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/tableau/en-us/Img/trust_layer_toxicity_GAI.png" alt="Toxicity scoring">
                            </td>
                            <td>
                                <p><b>Toxicity Scoring</b>
                                </p>
                                <ul>
                                    <li>
                                        <p>Einstein Trust Layer scores content on toxicity.</p>
                                    </li>
                                    <li>
                                        <p>Toxicity scores are logged and stored in Data Cloud as part of the audit trail.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/tableau/en-us/Img/trust_layer_auditing_GAI.png" alt="Auditing">
                            </td>
                            <td><b>Audit</b>
                                <p>Available with  Cloud+ and Tableau+ only</p>
                                <ul>
                                    <li>
                                        <p>Prompts, responses, and Trust signals are logged and stored in Data Cloud.</p>
                                    </li>
                                    <li>
                                        <p>Feedback can be used for improving prompt templates.</p>
                                    </li>
                                    <li>
                                        <p>Provides pre-built reports and dashboards for analysis.</p>
                                    </li>
                                </ul>
                                <p>For more information about Audit Trail see <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback.htm&amp;type=5" target="_blank">Einstein Audit and Feedback Data</a> in the Salesforce help.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>