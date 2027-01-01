---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e4275f37b3a238a27ea68325d401939cb913a5f5199bf625dae27d8d38472cc
title: Model Admissions Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_model_admissions_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_model_admissions_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f9f964db77b3de17324660a58356cdff8042bf030a44dfc5b5eb18ab91ebe7a
description: Review and manage an applicant's information, education history, and qualifications.
products:
  - Education
release: "264"
---
# Model Admissions Applications

Review and manage an applicant's information, education history, and qualifications.

- **[Model Admissions Applications](https://help.salesforce.com/s/articleView?id=sfdo.eda_model_admissions_applications.htm&release=264.0.0&type=5)**  
    Application management in EDA relies on several custom objects for modeling an applicant's information, education history, and qualifications—namely Application, Affiliation, Education History, Test, and Test Score.

## Model Admissions Applications

Application management in EDA relies on several custom objects for modeling an applicant's information, education history, and qualifications—namely Application, Affiliation, Education History, Test, and Test Score.

First, let's summarize the basics of these admissions-focused objects.

- The Application object is related to the Contact who represents an applicant to an institution or a program. It can also be related to the Contact who prepares an Application on behalf of the applicant Contact.
- An Application record is always for a specific program, and often for a specific Term.
- The Education History object relates the Contact to the educational institutions (Accounts) where they've studied.
- The Test and Test Score objects help you track testing-related data such as standardized tests and entrance exams, if your institution accepts test score data. A Test Score record is a child of a Test record.

![Corresponding diagram of information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/edu_model_erd_app_admissions.png)

Let's see an example of how an applicant's data records can be structured in EDA. Student Madison Hadzic is a senior at Daisy Bates Academy, applying to Connected University for undergraduate admission in the 2021-2022 Fall Term. Here's how the Admissions team has tracked her budding relationship with Connected University, starting from the time that Madison first came on the university's radar. Each table summarizes what type of record was created, and when, and why.

**Contact record**

  
| Record name | Record created when... | Record represents... |
| --- | --- | --- |
| Madison Hadzic | Madison attended a Connected University virtual recruiting event during the summer between her junior and senior years, and signaled her intent to apply. | A student with qualified interest in attending Connected University. |

**Account name**

  
| Record name | Record created when... | Record represents... |
| --- | --- | --- |
| Madison Hadzic Administrative Account | Madison's Contact record was created. | The container Account for an applicant's Contact record, assuming Connected University uses the Administrative Account model. |

**Affiliation name** If Madison is later admitted, this Affiliation record can be updated so that her Role is set to Student.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:20%">
            <col style="width:40%">
            <col style="width:40%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26788e142">Record name</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26788e144">Record created when...</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26788e146">Record represents...</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Record name" class="slds-cell-wrap" style="vertical-align:top;" headers="d26788e142 ">AF-123987</td>
              <td data-label="Record created when..." class="slds-cell-wrap" style="vertical-align:top;" headers="d26788e144 ">Madison's Contact record was created.</td>
              <td data-label="Record represents..." class="slds-cell-wrap" style="vertical-align:top;" headers="d26788e146 ">
                <p>Madison’s interest in Connected University as a prospect. </p>
                <ul>
                  <li>Organization is set to Connected University</li>
                  <li>Role is set to Applicant</li>
                  <li>Status is set to Current</li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>

**Application record**

  
| Record name | Record created when... | Record represents... |
| --- | --- | --- |
| APP-2681 | Madison started filling out her application. | A student's admissions application. |

**Education History record**

  
| Record name | Record created when... | Record represents... |
| --- | --- | --- |
| EH-8925 | Connected University receives Madison's educational history data from her Application and structures it in Education History records. | The applicant's current attendance at an educational institution, Daisy Bates Academy. |
| EH-8937 | Connected University receives Madison's educational history data from her Application and structures it in Education History records. | The applicant's completion of a summer study program at an educational institution, Aroha University. |

**Test record**

  
| Record name | Record created when... | Record represents... |
| --- | --- | --- |
| TST-6442 | Connected University receives Madison's testing data from her Application and structures it in Test records. | The first time the applicant took a standardized test, the ACT. |
| TST-6443 | Connected University receives Madison's testing data from her Application and structures it in Test records. | The applicant retaking a standardized test, the ACT. |

**Test Score record**

  
| Record name | Record created when... | Record represents... |
| --- | --- | --- |
| SCR-3160 | Connected University receives Madison's testing data from her Application and structures it in Test Score records. | The results from the first time the applicant took the ACT. |
| SCR-3163 | Connected University receives Madison's testing data from her Application and structures it in Test Score records. | The results from the applicant retaking the ACT. |

Additional objects for managing application requirements and the application review process are available through Admissions Connect, an application from Salesforce.org that further customizes EDA for the admissions lifecycle. Learn more in the [Admissions Connect Documentation](https://help.salesforce.com/s/articleview?id=sfdo.admissions_connect.htm).