---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93f2abe6e0b08f0ab66a5208444199cf91f96f0b094ba896f86bf79e16f5956c
title: Model Suspects and Prospects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_model_suspects_and_prospects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_model_suspects_and_prospects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b533b49c1c7d75b6983fed7af573618a8905480894b098d03f0acfc3da3bf159
description: Identify and recruit the best-fit applicants for your institution.
products:
  - Education
release: "264"
---
# Model Suspects and Prospects

Identify and recruit the best-fit applicants for your institution.

- **[Model Suspects and Prospects](https://help.salesforce.com/s/articleView?id=sfdo.eda_model_suspects_and_prospects.htm&release=264.0.0&type=5)**  
    In order to find the best-fit applicants for your institution, recruiting tracks suspects and prospects. Use the standard Lead and Contact Salesforce objects to track suspects and prospects, respectively. Here's why: Prospects have signaled interest in your institution, so creating a Contact record for them gives recruiting teams more robust detail to better engage with potential students. Suspects, on the other hand, haven't yet signaled interest so it's premature to create Contacts for them. When a suspect does raise their hand, convert the Lead to a Contact and Account.

## Model Suspects and Prospects

In order to find the best-fit applicants for your institution, recruiting tracks suspects and prospects. Use the standard Lead and Contact Salesforce objects to track suspects and prospects, respectively. Here's why: Prospects have signaled interest in your institution, so creating a Contact record for them gives recruiting teams more robust detail to better engage with potential students. Suspects, on the other hand, haven't yet signaled interest so it's premature to create Contacts for them. When a suspect does raise their hand, convert the Lead to a Contact and Account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note Your institution can choose to model suspects and prospects differently using EDA's flexible architecture. However, this approach is our recommendation for EDA.

At Connected University, the recruiting team is looking for applicants from the East Coast. They have a list of recent PSAT takers in that region who have agreed to share their information with schools, but haven't specifically reached out to Connected University. The recruiting team prepared the list and imported the data to create Lead records for each suspect. Let’s look more closely at one suspect, Louis Lombard.

### Lead record

The recruiting team sends targeted marketing emails to the Leads, and Louis responds to one asking for more information about the Computer Science program. A recruiting team member responds to his email and then converts Louis’s Lead record, which creates these records.

  
| Record name | Record created when... | Record represents... |
| --- | --- | --- |
| Louis Lombard | Connected University imported a list acquired from a testing service. | A suspect who hasn't signaled interest in the university. |

### Contact record

  
| Record name | Record created when... | Record represents... |
| --- | --- | --- |
| Louis Lombard | Louis's Lead record was converted. | A prospect who has signaled interest in the university. |

### Account record

  
| Record name | Record created when... | Record represents... |
| --- | --- | --- |
| Lombard Administrative Account | Louis's Lead record was converted. | The container Account for a prospect's Contact record, assuming Connected University uses the Administrative Account model. |

### Opportunity record

To track Louis as a prospect who's interested in the Computer Science program, the recruiter also creates an Affiliation record.

  
| Record name | Record created when... | Record represents... |
| --- | --- | --- |
| Lombard- Undergrad Fall '22 | Louis's Lead record was converted. | An official chance for the prospect to enroll at the university. |

### Affiliation record

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28953e274">Record name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28953e277">Record created
                  when...</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28953e280">Record
                  represents...</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Record name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28953e274 ">AF-123456</td>

                <td data-label="Record created when..." class="slds-cell-wrap" style="vertical-align:top;" headers="d28953e277 ">A recruiting staff
                  member updates Louis's Contact record.</td>

                <td data-label="Record represents..." class="slds-cell-wrap" style="vertical-align:top;" headers="d28953e280 ">
                  <p>Louis's interest in the
                    Computer Science program.&nbsp;</p>
                  <ul>
                    <li>
                      <p>Organization is set to B.S. in Computer
                        Science</p>
                    </li>

                    <li>
                      <p>Role
                        is set to Prospect</p>
                    </li>

                    <li>
                      <p>Status is set to Current</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

Now the recruiting team can deliver Louis a more personalized recruitment experience that focuses on what the Computer Science program can offer. 

For more information about how to configure and use Leads in EDA, see [Lead](https://help.salesforce.com/s/articleview?id=sfdo.eda_lead.htm). Also review our recommendations for importing Leads in [Recommended Data Import Sequence for EDA](https://help.salesforce.com/s/articleview?id=sfdo.eda_data-import-sequence.htm).