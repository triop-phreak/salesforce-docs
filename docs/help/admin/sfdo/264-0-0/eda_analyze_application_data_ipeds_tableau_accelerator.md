---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bd07e1bbea4ab555d7401d9879d274b5d8e3de60f82f8c0c185bf49ea42f14f
title: Analyze Application Data with the IPEDS Tableau Accelerator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_analyze_application_data_ipeds_tableau_accelerator.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_analyze_application_data_ipeds_tableau_accelerator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73928475cd800cdac9f2156f59609ed20a77fdc01277af84400c94a0c6c4c1a5
description: Bring application insights into one place and discover trends in your admissions cycle by using the Integrated Postsecondary Education Data System (IPEDS) Tableau Accelerator.
products:
  - Education
release: "264"
---
# Analyze Application Data with the IPEDS Tableau Accelerator

Bring application insights into one place and discover trends in your admissions cycle by using the Integrated Postsecondary Education Data System (IPEDS) Tableau Accelerator.

- **[Learn About the IPEDS Tableau Accelerator](https://help.salesforce.com/s/articleView?id=sfdo.eda_analyze_application_data_ipeds_tableau_accelerator.htm&release=264.0.0&type=5)**  
    The IPEDS Tableau Accelerator with Salesforce allows you to compare acceptance rates, yield rates, enrollment, and awards/degrees between institutions.
- **[Understand the Data Model Requirements](https://help.salesforce.com/s/articleView?id=sfdo.eda_analyze_application_data_ipeds_tableau_accelerator.htm&release=264.0.0&type=5)**  
    Learn about the IPEDS data sources and structure so that you can put IPEDS to work effectively at your institution.
- **[Connect Salesforce to Tableau](https://help.salesforce.com/s/articleView?id=sfdo.eda_analyze_application_data_ipeds_tableau_accelerator.htm&release=264.0.0&type=5)**  
    After you have a Tableau account, connect it to Education Data Architecture (EDA) to start with our ready-made dashboards.
- **[Explore the Dashboards](https://help.salesforce.com/s/articleView?id=sfdo.eda_analyze_application_data_ipeds_tableau_accelerator.htm&release=264.0.0&type=5)**  
    The IPEDS Tableau Accelerator includes eight dashboards.
- **[Best Practices for Using and Maintaining Your Dashboards](https://help.salesforce.com/s/articleView?id=sfdo.eda_analyze_application_data_ipeds_tableau_accelerator.htm&release=264.0.0&type=5)**  
    Get the most out of your data analyses by adhering to proven strategies.

## Learn About the IPEDS Tableau Accelerator

The IPEDS Tableau Accelerator with Salesforce allows you to compare acceptance rates, yield rates, enrollment, and awards/degrees between institutions.

It also allows you to compare acceptance rates, yield rates, enrollment, and completions between IPEDS and your institution’s Salesforce data.

See [Salesforce Education Cloud IPEDS Accelerator](https://exchange.tableau.com/products/622).

## Understand the Data Model Requirements

Learn about the IPEDS data sources and structure so that you can put IPEDS to work effectively at your institution.

The following IPEDS data sources have been built with Tableau Prep Builder and are embedded in the Accelerator:

- Admissions (ADM) for 2018, 2019, and 2020
- 12-Month Enrollment (EFFY) for 2018, 2019, and 2020
- Completions (C) for 2018, 2019, and 2020
- Institutional Characteristics (HD)

To add more years, beyond 2018, 2019, and 2020, to the data sources, you have two options:

- Wait for the new IPEDS Tableau Accelerator to be published on the Tableau Exchange.
- Manually update the data sources:
    
    1. Download the flow from Tableau Exchange.
    2. Download the files from IPEDS.
    3. Open the flow in Tableau Prep Builder.
    4. Rebuild the data sources with the new IPEDS files.

The workbook also shows data from these Salesforce objects for the four dashboards that start with IPEDS + SF:

- Account with Academic Program and Educational Institution record types
- Address
- Application
- Contact
- Education History
- Term
- User

In addition, the model also uses geomarket codes from the College Board.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)

Tip To view a visual representation of the data model in Tableau, click the Data Source tab.

In general, the dashboards use a generic data model that can easily fit the needs of most institutions. Here’s how the data needs to be modeled and structured in your org.

### Application and User

To filter data in the dashboard by staff member or manager, you have User records structured using this parent-child relationship.

- User
    
    - User
        
        Application records specify an Owner (OwnerId) field that points to an employee at your institution. In addition, each User record specifies another employee in the Manager (ManagerId) field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note The data model requires that employees, not applicants, own Application records.

Let’s look at how this model works for a recruiter named Cali Nguyen.

Application Record

   
| Application Name | Applicant | Applying To | Owner |
| --- | --- | --- | --- |
| APP-0123 | Marla Gianni | B.S. Computer Science | Cali Nguyen |

User Record

  
| Name | Title | Manager |
| --- | --- | --- |
| Cali Nguyen | Admissions Recruiter | Dimitri Trapalis |
| Dimitri Trapalis | Admissions Director | \-- |

### Application and Account (for Academic Programs)

To filter data in the dashboard by program, you have Account records structured using this parent-child relationship.

- Institution (record type is Educational Institution)
    
    - Department (record type is University Department)
        
        - Program (record type is Academic Program)
            
            The program Account record is specified in the Applying To field on the Application record.

Let’s look at how this model works for a student named Marla Gianni.

Application Record

   
| Application Name | Applicant | Applying To | Application Status |
| --- | --- | --- | --- |
| APP-0123 | Marla Gianni | B.S. Computer Science | Incomplete |

Account Records

  
| Account Name | Account Record Type | Parent Account |
| --- | --- | --- |
| B.S. Computer Science | Academic Program | Department of Computer Science |
| Department of Computer Science | University Department | Connected University |
| Connected University | Educational Institution | \-- |

### Education History and Account (for Educational Institutions)

To filter data in the dashboard by High School District or High School, you have Account records structured using this parent-child relationship. 

- District (record type is Educational Institution)
    
    - High School (record type is Educational Institution)
        
        The high school's Account is specified in the Educational Institution Account (hed\_\_Account\_\_c) field of the Contact's related Education History record.

If you’re not using Accounts to identify school districts, you can still filter for high schools. Also, keep in mind that there's no qualifying logic to determine if the Account is for a high school. Therefore, college-related data can show up in the High School filter.

Let’s look at how this model works for a student named Marla Gianni.

Education History Record

  
| Education History Name | Contact | Educational Institution Account |
| --- | --- | --- |
| EH-1234 | Marla Gianni | Trailhead Academy High School |

Account Records

  
| Account Name | Account Record Type | Parent Account |
| --- | --- | --- |
| Trailhead Academy High School | Educational Institution | Village East School District |
| Village East School District | Educational Institution | \-- |

## Connect Salesforce to Tableau

After you have a Tableau account, connect it to Education Data Architecture (EDA) to start with our ready-made dashboards.

If you're new to Tableau, purchase at least one Creator license to get started. You can also [start a free 14-day trial](https://www.tableau.com/products/desktop/download).

Connect using either Tableau Online or Tableau Desktop.

### Use Tableau Online

1. Go to [Tableau Online](https://www.tableau.com/tableau-login-hub) and log in.
2. On the home page, click **Accelerator Dashboards**. If you don’t land on the home page, click **Home**, and then click **See All**.
3. On the Starters page, set your Data Sources filter to **Salesforce**.
4. Click **IPEDS Tableau Accelerator**.
5. Click **Sign in to Salesforce** and log in.

### Use Tableau Desktop

1. Download the IPEDS Tableau Accelerator from [Tableau Exchange](https://exchange.tableau.com/products/622).
2. Open Tableau Desktop.
3. From the Tableau Desktop home page, click **Open a Workbook**.
4. In the Data menu, select each data source that you want to use, and then select **Edit Data Source**.
5. Log in and select **Allow** to give access to your data.

## Explore the Dashboards

The IPEDS Tableau Accelerator includes eight dashboards.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note Application Status values are grouped in these buckets.

- Complete: Accepted Offer, Admit, Admit with Conditions, Declined Offer, Deferred Offer, Deny
- In Progress: In Review, Incomplete, Received, Submitted, Waitlist

To change these buckets, edit the Application Status (group) in the workbook.

### Acceptance Rate | IPEDS — Institution Comparison

Compare two sets of institution acceptance rates. To view this dashboard, select the **IPEDS Acceptance Rate** tab.

![Acceptance Rates dashboard with sample data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/acceptance_rates.png)

- Hover over the icon to learn more about this dashboard and how you can use the reporting data (1).
- Filter the Set 1 data by Institution Name, School Year, OPE ID, State, Institution Level, Institution Sector, Institution Size, Title IV Eligibility, HBCU, Tribal College, and Highest Credential Level (2).
- Use the **Rates** and **Total** dropdown lists to filter the Set 1 Acceptance Rates report by rates, counts, and totals by gender. Hover over values for more information (3).
- Filter the Set 2 data by Institution Name, School Year, OPE ID, State, Institution Level, Institution Sector, Institution Size, Title IV Eligibility, HBCU, Tribal College, and Highest Credential Level (4).
- Use the **Total** dropdown list to filter the Set 2 Acceptance Rates report by gender. Hover over values for more information (5).
- View the Set 1 Acceptance Rates graphically (6).
- View the Set 2 Acceptance Rates graphically (7).

### Yield rates | IPEDS — Institution Comparison

Compare two sets of institution yield rates. To view this dashboard, select the **IPEDS Yield Rate** tab.

![Institution yield rates comparison dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/yield_rates.png)

- Hover over the icon to learn more about this dashboard and how you can use the reporting data (1).
- Filter the Set 1 data by Institution Name, School Year, OPE ID, State, Institution Level, Institution Sector, Institution Size, Title IV Eligibility, HBCU, Tribal College, and Highest Credential Level (2).
- Use the **Rates** and **Total** dropdown lists to filter for admissions or enrollment rates and totals by gender. Hover over values for more information (3).
- Filter the Set 2 data by Institution Name, School Year, OPE ID, State, Institutional Level, Institution Sector, Institution Size, Title IV Eligibility, HBCU, Tribal College, and Highest Credential Level (4).
- Use the **Rates** and **Total** dropdown lists to filter for admissions or enrollment rates and totals by gender. Hover over values for more information (5).
- View the Set 1 Yield Rates graphically (6).
- View the Set 2 Yield Rates graphically (7).

### Enrollment | IPEDS — Institution Comparison

Compare two sets of institution 12-Month enrollments. To view this dashboard, select the **IPEDS Enrollment** tab.

![This dashboard compares two sets of enrollment data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/enrollment.png)

- Hover over the icon to learn more about this dashboard and how you can use the reporting data (1).
- Filter the Set 1 data by Institution Name, School Year, OPE ID, State, Institution Level, Institution Sector, Institution Size, Title IV Eligibility, HBCU, Tribal College, and Highest Credential Level (2).
- Use the **Grand total** dropdown list to filter the Set 1: 12-Month Enrollment report by genders, races, and ethnicities. Hover over values for more information (3).
- Filter the Set 2 data by Institution Name, School Year, OPE ID, State, Institution Level, Institution Sector, Institution Size, Title IV Eligibility, HBCU, Tribal College, and Highest Credential Level (4).
- Use the **Grand total** dropdown list to filter the Set 2: 12-Month Enrollment report by genders, races and ethnicities. Hover over values for more information (5).
- View the Set 1: 12-Month Enrollment report graphically and use the **Grand total** menu to filter the report by genders, races, and ethnicities. (6).
- View the Set 2: 12-Month Enrollment report graphically and use the **Grand total** menu to filter the report by genders, race, and ethnicities (7).

### Awards/Degrees | IPEDS — Institution Comparison

Compare two sets of institution completions. To view this dashboard, select the **IPEDS Completers** tab.

![This dashboard compares two sets of awards and degrees conferred by selected institutions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/awards_degrees.png)

- Hover over the icon to learn more about this dashboard and how you can use the reporting data (1).
- Filter the Set 1 data by Institution Name, School Year, OPE ID, State, Institution Level, Institution Sector, Institution Size, Title IV Eligibility, HBCU, Tribal College, and Highest Credential Level (2).
- Use the **Grand total** dropdown list to filter the Set 1: Awards/Degrees Conferred report by genders, races and ethnicities. Hover over values for more information (3).
- Filter the Set 2 data by Institution Name, School Year, OPE ID, State, Institution Level, Institution Sector, Institution Size, Title IV Eligibility, HBCU, Tribal College, and Highest Credential Level (4).
- Use the **Grand total** dropdown list to filter the Set 2: Awards/Degrees Conferred report by genders, races and ethnicities. Hover over values for more information (5).
- View the Set 1: 12-Month Enrollment report graphically and use the Grand total menu to filter the report by genders, races, and ethnicities (6).
- View the Set 2: 12-Month Enrollment report graphically, and use the Grand total menu to filter the report by genders, races, and ethnicities (7).

### Acceptance Rates | IPEDS — Salesforce Comparison

Compare institution completions from IPEDS with yours in Salesforce. To view this dashboard, select the **IPEDS + SF Acceptance Rate** tab.

![Compare IPEDS acceptance rates with Salesforce acceptance rates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/accept_rates_ipedsvsf.png)

- Hover over the icon to learn more about this dashboard and how you can use the reporting data (1).
- Filter the Set 1 data by Institution Name, School Year, OPE ID, State, Institution Level, Institution Sector, Institution Size, Title IV Eligibility, HBCU, Tribal College, and Highest Credential Level (2).
- Use the **Rates** and **Total** dropdown lists to filter the Set 1: Acceptance Rates report by Admissions, Applicants, and gender. Hover over values for more information (3).
- Filter the Set 2 Salesforce data by Application Date, Institution Name, Term, Ethnicity, Race, Gender, and Military Service (4).
- Use the **Rates** dropdown list to filter the Salesforce: Acceptance Rates report by Admissions or Applicants. Hover over values for more information (5).
- View the Set 1: Acceptance Rates graphically (6).
- View the Set 2 Salesforce: Acceptance Rates graphically (7).

### Yield Rates | IPEDS — Salesforce Comparison

Compare institution yield rates from IPEDS with your rates in Salesforce. To view this dashboard, select the **IPEDS + SF Yield Rate** tab.

![This dashboard compares IPEDS yield rates with Salesforce yield rates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/ipeds_sf_yield_rate.png)

- Hover over the icon to learn more about this dashboard and how you can use the reporting data (1).
- Filter the Set 1 data by Institution Name, School Year, OPE ID, State, Institution Level, Institution Sector, Institution Size, Title IV Eligibility, HBCU, Tribal College, and Highest Credential Level (2).
- Use the **Rates** and **Total** dropdown lists to filter the Set 1: Yield Rate report by Enrolled or Admissions rates, and gender. Hover over values for more information (3).
- Filter the Set 2 Salesforce data by Application Date, Institution Name, Term, Ethnicity, Race, Gender, and Military Service (4).
- Use the **Rates** dropdown list to filter the Salesforce: Yield Rates report by Enrolled and Admission rates. Hover over values for more information (5).
- View the Set 1: Yield Rates report graphically (6).
- View the Set 2 Salesforce: Yield Rates report graphically (7).

### Enrollment | IPEDS — Salesforce Comparison

Compare institution 12-Month enrollments from IPEDS with your enrollment data in Salesforce. To view this dashboard, select the **IPEDS + SF Enrollment** tab.

![This dashboard compares IPEDS 12-month enrollment rates with Salesforce 12-month enrollment rates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/enrollment_ipeds_sf.png)

- Hover over the icon to learn more about this dashboard and how you can use the reporting data (1).
- Filter the Set 1 data by Institution Name, School Year, OPE ID, State, Institution Level, Institution Sector, Institution Size, Title IV Eligibility, HBCU, Tribal College, and Highest Credential Level (2).
- Use the **Grand total** dropdown list to filter the Set 1: 12-Month Enrollment report by race, ethnicity, and gender. Hover over values for more information (3).
- Filter the Set 2 Salesforce data by Application Date, Institution Name, Term, Ethnicity, Race, Gender, and Military Service (4).
- View the Salesforce: 12-Month Enrollment report. Hover over values for more information (5).
- View the Set 1: 12-Month Enrollment report graphically, and use the **Grand total** dropdown list to filter the report by gender, race, and ethnicity (6).
- View the Set 2 Salesforce: 12-Month Enrollment report graphically (7).

### Completers | IPEDS — Salesforce Comparison

Compare institution completions from IPEDS with yours in Salesforce. To view this dashboard, select the **IPEDS + SF Completers** tab.

![This dashboard compares IPEDS awards and degrees conferred with Salesforce awards and degrees conferred](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/ipeds_sf_completers.png)

- Hover over the icon to learn more about this dashboard and how you can use the reporting data (1).
- Filter the Set 1 data by Institution Name, School Year, OPE ID, State, Institution Level, Institution Sector, Institution Size, Title IV Eligibility, HBCU, Tribal College, and Highest Credential Level (2).
- Use the **Grand Total** dropdown list to filter the Set 1: Awards/Degrees Conferred report by race, ethnicity, and gender. Hover over values for more information (3).
- Filter the Set 2 Salesforce data by Graduation Year, Institution Name, Term, Ethnicity, Race, Gender, and Military Service (4).
- View the Salesforce: Awards/Degrees Conferred report. Hover over values for more information (5).
- View the Set 1: Awards/Degrees Conferred report graphically. Use the **Grand total** dropdown list to filter the report by race, ethnicity, and gender (6).
- View the Set 2 Salesforce: Awards/Degrees Conferred report graphically (7).

## Best Practices for Using and Maintaining Your Dashboards

Get the most out of your data analyses by adhering to proven strategies.

- Keep your dashboards up to date with current data from your org. For more information, see [Keep Data Fresh](https://help.tableau.com/current/online/en-us/to_keep_data_fresh.htm) in Tableau Help.
- Customize dashboards with formatting to enhance analysis and presentation. You can also remove filters that aren't relevant and add your own. For more information, see [Format Your Work](https://help.tableau.com/current/pro/desktop/en-us/formatting.htm) in Tableau Help.
- Export Tableau data to various image file types for use in presentations or other communications.
- If you need help, log a [support case with Tableau](https://www.tableau.com/support/case).