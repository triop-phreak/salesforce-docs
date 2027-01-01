---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a908623be3ebeb19c36d019eaccd8d625841a88b774f0731eceffb32e7a8fadd
title: Academic Certification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_academic_certification.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_academic_certification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c960b57fc5ac93fd70c73c671054aa551a5a24a24f0a5a88e2362c320491dfa3
description: Academic Certification represents an academic degree, diploma, or certificate.
products:
  - Education
release: "264"
---
# Academic Certification

Academic Certification represents an academic degree, diploma, or certificate.

- **[Sample Uses for Academic Certification](https://help.salesforce.com/s/articleView?id=sfdo.k12_academic_certification.htm&release=264.0.0&type=5)**  
    An Academic Certification identifies that a person has completed a course of study. Let's look at some uses for the Academic Certification object.
- **[Academic Certification Record Types](https://help.salesforce.com/s/articleView?id=sfdo.k12_academic_certification.htm&release=264.0.0&type=5)**  
    Learn about the preconfigured records types that come with K-12 Architecture Kit.
- **[Keep Up with Academic Certification Updates](https://help.salesforce.com/s/articleView?id=sfdo.k12_academic_certification.htm&release=264.0.0&type=5)**  
    Consider these updates, depending on which version of K-12 Architecture Kit you originally installed.
- **[Create an Academic Certification Record](https://help.salesforce.com/s/articleView?id=sfdo.k12_academic_certification.htm&release=264.0.0&type=5)**  
    Track learners’ degrees, diplomas, or other certifications by creating Academic Certification records.

## Sample Uses for Academic Certification

An Academic Certification identifies that a person has completed a course of study. Let's look at some uses for the Academic Certification object.

- University—Define a degree or certificate along with its academic level and fields of study that your institution offers.
- K-12—Define a diploma that your educational institution offers.

## Academic Certification Record Types

Learn about the preconfigured records types that come with K-12 Architecture Kit.

- Degree—A certification related to the completion of a course of study.
- Diploma—A certification related to the completion of a course of study, such as a high school diploma in the United States.
- Certificate—A certification related to the completion of specific courses.

## Keep Up with Academic Certification Updates

Consider these updates, depending on which version of K-12 Architecture Kit you originally installed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14922e185">If Installed Before Version</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14922e188">Configuration Task</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d14922e185 ">

                <span id="keep_up_with_academic_certification_updates__ph-1-22"><a name="keep_up_with_academic_certification_updates__ph-1-22"><!-- --></a>1.22</span>
              </td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d14922e188 ">
                <ul>
                  <li>Add the Academic Certification related list to the appropriate Account page layouts.</li>

                  <li>
                    <p>Add the following fields to the appropriate Education History page layouts.</p>
                    <ul>
                      <li>Credentialing Identifier</li>

                      <li>
                        <p>Credits Earned</p>
                      </li>

                      <li>
                        <p>Status</p>
                      </li>

                      <li>
                        <p>Verification Status</p>
                      </li>

                      <li>
                        <p>Verification Status Date</p>
                      </li>

                    </ul>

                  </li>

                  <li>
                    <p>Add the Education History lookup field to the Program Enrollment object.</p>
                  </li>

                </ul>
                <p style="margin-bottom:0;">Learn about updating page layouts in <a href="https://help.salesforce.com/s/articleView?id=sfdo.display_cust_obj_post_rel.htm&amp;release=264.0.0&amp;type=5" title="When we release new objects, they’re not automatically displayed in your existing org.">Display a New Custom Object After a Product Release</a>.</p>
              </td>

            </tr>
          </tbody>
        </table>

## Create an Academic Certification Record

Track learners’ degrees, diplomas, or other certifications by creating Academic Certification records.

1. If the Contact record has an Academic Certification related list, click **New**. If not, from the App Launcher, find and select **Academic Certifications**, and click **New**.
2. Select a record type and click **Next**.
3. Enter all relevant details.
4. Click **Save**. Or click **Save & New** to create another Academic Certification record.