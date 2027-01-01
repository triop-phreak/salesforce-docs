---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65279465c0179567aed0640641785adfaa52c9b673f93f8a65b606defda4f9db
title: Configure License Training Requirements in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_concept_configure_occupational_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_configure_occupational_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1bab31cb07da90af23081951a99c5a615a4ee77c8235f028c542c87c2f8ec24
description: Set up the training courses, course offerings, and exams that individuals must complete to qualify for professional and occupational licenses.
products:
  - Public Sector
release: "264"
---
# Configure License Training Requirements in Public Sector

Set up the training courses, course offerings, and exams that individuals must complete to qualify for professional and occupational licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27978e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27978e65 ">To create training course, course offering, and examination records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27978e65 ">Public Sector Access</td>

          </tr>
        </tbody>
      </table>

To issue professional or occupational licenses, many regulatory authorities require that licensees first complete a course of study or pass an exam. Licensing tests assess a test taker's knowledge of the health and public safety measures that protect consumers within their scope of practice. The tests ensure that licensees understand the basic skills required to work safely and not harm a consumer. For example, barbers and hair stylists must pass a written examination. Certified public accountants, licensed clinical social workers, pharmacists, registered dental hygienists, and other professionals must complete board-approved education courses and pass an examination.

In Public Sector, these objects represent training and testing requirements for professional and occupational licenses.

Training Course

A course that's required for an individual to complete to qualify for an occupational or professional license. Includes the course name, a description, and total credits and hours.

Course Offering

An instance of a training course, including its name, a description, the location, and the start and end dates.

Examination

Information about authorized examinations that qualify an individual for a professional or occupational license or permit, including the name, description, and status.

Training Course Participant

A training course completed by a person. Includes details such as the participant's name, the course offering ID, the name of the institution that offered the training, and the result.

Person Education

Information about the professional education for a person who's applying for a professional or occupational license or permit. Includes the person's contact ID, the name of the degree and the educational institution, the education level, graduation date, and status.

Person Examination

Information about an examination taken by a person who's applying for a professional or occupational license or permit. Includes the person's contact ID, the name of the exam and the institution that offered the exam, and the result, score, completion date, and effective to and from dates.

![A diagram that shows the relationships between the training and testing objects for Public Sector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_lpi_training_objects.png)

Here's how to create training course, course offering, and examination records in Public Sector.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Training courses, course offerings, and examinations are good candidates for bulk data import. See [About Data Loader](https://help.salesforce.com/s/articleView?id=xcloud.data_loader_about.htm&type=5&language=en_US).

## Create a Training Course

Define the training courses that are required for professional and occupational licenses and permits.

1. From the App Launcher, find and select **Training Courses**.
2. Click **New**.
3. Enter a name and, optionally, a description for the course. For example, for Name, enter Dental Anatomy. For Description, enter Overview of dental anatomy, including the primary and permanent dentitions, normal facial and intraoral anatomy, and the anatomy of the periodontium.
4. For Status, select **Active**.
5. Enter the total credits and hours for the course.
6. Save your changes.

## Create a Training Course Offering

Create an instance of a training course with a specific location and dates.

1. From the App Launcher, find and select **Course Offerings**.
2. Click **New**.
3. Enter a name and, optionally, a description for the course. For example, for Name, enter Dental Anatomy Spring 2023.
4. Select a location, or create one.
5. Enter the start and end dates and times for the course offering.
6. For Course Name, select the training course related to the offering. For example, select **Dental Anatomy**.
7. Save your changes, or save them and create another course offering.

## Create an Examination

Define the exams that are required for professional and occupational licenses and permits.

1. From the App Launcher, find and select **Examinations**.
2. Click **New**.
3. Enter a name and, optionally, a description for the examination. For example, for Name, enter Registered Dental Hygienist Clinical Examination.
4. For Status, select **Active**.
5. Save your changes.

To fully enable licensing training functionality in Public Sector, tie the objects to applications on your Experience Cloud site. Customize the Omniscript individual license application template or create an Omniscript form that requires applicants to provide training course, course offering, and examination details. Use an Omnistudio Data Mapper to create training course participant and person examination records, or person education records, upon submission. See [Create and Update Data from Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_create_and_update_data_from_omniscripts_23157.htm&type=5&language=en_US).