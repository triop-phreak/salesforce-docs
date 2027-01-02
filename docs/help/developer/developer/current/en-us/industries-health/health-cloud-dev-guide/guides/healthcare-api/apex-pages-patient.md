---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a704a93b9017555ad53c8623c17d02f908a300054d526a30c41d09c1ea4fa95
title: Create Patient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-pages-patient.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-pages-patient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 980937178a131c3df719d4fc4e487de673a260c16d72581f49c1ff0df26d1ad0
products:
  - Health
---

# Create Patient

Use this single Apex API to create a patient record rather than making separate calls to the Account and Contact objects. The Person Account object and the Individual record type (for Account and Contact objects) are both supported.

A single API call creates a patient record and populates all fields. If you’ve defined custom fields, it manages those as well.

If something goes wrong while inserting data, the API rolls back to prevent leaving orphan records behind.

## Usage

Instantiate a patient using the relevant record type:


```apex
HealthCloudGA.Patient patient = new HealthCloudGA.Patient();
        patient.PatientClass = 'Individual'; // record type
        // OR
        // patient.PatientClass = 'PersonAccount';
```

Set standard fields:


```apex
        patient.FirstName = 'Charles';
        patient.LastName = 'Green';
        //... similarly set additional standard fields for Individual record type
```

Set custom fields:


```apex
        patient.customFields.put('customField','value');
        patient.customFields.put('DateTypeCustomField__c',Date.newInstance(2017,11,15));
```

Usage of PatientService:


```apex
public class HCBusinessAPIExample {
    public static void genSamplePatient(){
            
        HealthCloudGA.Patient patient = new HealthCloudGA.Patient();
        patient.PatientClass = 'Individual'; 
        patient.FirstName = 'Charles';
        patient.LastName = 'Green';
        //... set additional standard fields and custom fields
            
        HealthCloudGA.Result res = HealthCloudGA.PatientService.createPatient(patient);
            
        System.debug(res);
            
    }
}
```

