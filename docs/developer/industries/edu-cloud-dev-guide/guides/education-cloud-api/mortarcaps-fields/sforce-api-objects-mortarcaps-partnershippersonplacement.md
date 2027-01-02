---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5590fff557755a0c268b75497654d5f57feb4a5b94f02d0c84cf0345725ec24c
title: PartnershipPersonPlacement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-partnershippersonplacement.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-partnershippersonplacement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 151d21ddb35549b1a2964df3a301e33d4f4350f1af2e7e74a48d4e7528b3c7cb
products:
  - Education
---

# PartnershipPersonPlacement

Represents an individual's verified placement or participation delivered through a Partnership Agreement, linked to a specific program, and partner organization, including on-campus, research, internship, and employment experiences. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### Occupation

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the primary occupation typically associated with the placement.
-   **Possible values**:

    -   `Actor or Entertainer`
    -   `Architect or Urban Planner`
    -   `Artist`
    -   `Business (Clerical)`
    -   `Business Executive (Management, Administrator)`
    -   `Business Owner or Proprietor`
    -   `Business Salesperson or Buyer`
    -   `Clergy (Minister, Priest)`
    -   `Clergy (Other Religious)`
    -   `Clinical Psychologist`
    -   `College Administrator or Staff`
    -   `College Teacher`
    -   `Computer Programmer or Analyst`
    -   `Conservationist or Forester`
    -   `Dentist (Including Orthodontist)`
    -   `Dietitian or Nutritionist`
    -   `Engineer`
    -   `Farmer or Rancher`
    -   `Foreign Service Worker (Including Diplomat)`
    -   `Homemaker (Full-Time)`
    -   `Interior Decorator (Including Designer)`
    -   `Lab Technician or Hygienist`
    -   `Laborer`
    -   `Law Enforcement Officer`
    -   `Lawyer (Attorney) or Judge`
    -   `Military Service (Career)`
    -   `Musician (Performer, Composer)`
    -   `Nurse`
    -   `Optometrist`
    -   `Pharmacist`
    -   `Physician`
    -   `Policymaker or Government`
    -   `School Counselor`
    -   `School Principal or Superintendent`
    -   `Scientific Researcher`
    -   `Skilled Trades`
    -   `Social, Welfare, or Recreation Worker`
    -   `Teacher or Administrator (Elementary)`
    -   `Teacher or Administrator (Secondary)`
    -   `Therapist (Physical, Occupational, Speech)`
    -   `Veterinarian`
    -   `Writer or Journalist`
    -   `Other`

