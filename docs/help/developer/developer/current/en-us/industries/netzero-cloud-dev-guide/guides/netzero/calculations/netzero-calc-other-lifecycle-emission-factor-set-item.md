---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ad1303bed7686344a8d667dd58790a22544fea1bb1db10681df8865d6cf31fa
title: Other Lifecycle Emission Factor Set Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-other-lifecycle-emission-factor-set-item.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-other-lifecycle-emission-factor-set-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f05cc4b9d827a3a2020dd0e7f1e7a44242bf02e2bed00843afed646e62cb511
products:
  - Net Zero
---

# Other Lifecycle Emission Factor Set Item

The Other Lifecycle Emission Factor Set Item object represents the individual emissions factor for a fuel used to calculate emissions that occur throughout its lifecycle, from extraction to end-of-life.

For information about converting the values from one unit of measure to another compatible unit of measure, see [Conversion Factors](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-conversion-factors.md).

Here are the calculated fields:

-   **Well-To-Tank CO2e Emissions Factor (tCO2e/MWh) (Well2TkCo2eEmssnFctrMwh)**

    **Input Fields**

    -   Well-To-Tank CO2 Emissions Factor (Well2TkCo2EmssnFctr)
    -   Well-To-Tank CO2 Emissions Factor Unit (Well2TkCo2EmssnFctrUnit)
    -   Well-To-Tank CH4 Emissions Factor (Well2TkCh4EmssnFctr)
    -   Well-To-Tank CH4 Emissions Factor Unit (Well2TkCh4EmssnFctrUnit)
    -   Well-To-Tank N2O Emissions Factor (Well2TkN2oEmssnFctr)
    -   Well-To-Tank N2O Emissions Factor Unit (Well2TkN2oEmssnFctrUnit)
    -   Parent Emissions Factor (ParentEmissionFactorId)

        -   CH4 Global Warming Potential (Ch4GlblWarmingPot)
        -   N2O Global Warming Potential (N2oGlblWarmingPot)
    **Calculations**

    Well-To-Tank CO2e Emissions Factor (tCO2e/MWh) = 0 + Well-To-Tank CO2 Emissions Factor × (conversion factor for tonnes/MWh based on Well-To-Tank CO2 Emissions Factor Unit)

    + Well-To-Tank CH4 Emissions Factor × (conversion factor for tonnes/MWh based on Well-To-Tank CH4 Emissions Factor Unit) × ParentEmissionFactor.CH4 Global Warming Potential

    + Well-To-Tank N2O Emissions Factor × (conversion factor for tonnes/MWh based on Well-To-Tank N2O Emissions Factor Unit) × ParentEmissionFactor.N2O Global Warming Potential

-   **Well-To-Tank CO2e Emissions Factor (tCO2e/Km) (Well2TkCo2eEmssnFctrKm)**

    **Input Fields**

    -   Well-To-Tank CO2 Emissions Factor (Well2TkCo2EmssnFctr)
    -   Well-To-Tank CO2 Emissions Factor Unit (Well2TkCo2EmssnFctrUnit)
    -   Well-To-Tank CH4 Emissions Factor (Well2TkCh4EmssnFctr)
    -   Well-To-Tank CH4 Emissions Factor Unit (Well2TkCh4EmssnFctrUnit)
    -   Well-To-Tank N2O Emissions Factor (Well2TkN2oEmssnFctr)
    -   Well-To-Tank N2O Emissions Factor Unit (Well2TkN2oEmssnFctrUnit)
    -   Parent Emissions Factor (ParentEmissionFactorId)

        -   CH4 Global Warming Potential (Ch4GlblWarmingPot)
        -   N2O Global Warming Potential (N2oGlblWarmingPot)
    **Calculations**

    Well-To-Tank CO2e Emissions Factor (tCO2e/Km) = ((0 + Well-To-Tank CO2 Emissions Factor × (conversion factor for kg/km based on Well-To-Tank CO2 Emissions Factor Unit)

    + Well-To-Tank CH4 Emissions Factor × (conversion factor for kg/km based on Well-To-Tank CH4 Emissions Factor Unit) × ParentEmissionFactor.CH4 Global Warming Potential

    + Well-To-Tank N2O Emissions Factor × (conversion factor for kg/km based on Well-To-Tank N2O Emissions Factor Unit) × ParentEmissionFactor.N2O Global Warming Potential) / 1000)

-   **Well-To-Tank CO2e Emissions Factor (tCO2e/Kl) (Well2TkCo2eEmssnFctrKl)**

    **Input Fields**

    -   Well-To-Tank CO2 Emissions Factor (Well2TkCo2EmssnFctr)
    -   Well-To-Tank CO2 Emissions Factor Unit (Well2TkCo2EmssnFctrUnit)
    -   Well-To-Tank CH4 Emissions Factor (Well2TkCh4EmssnFctr)
    -   Well-To-Tank CH4 Emissions Factor Unit (Well2TkCh4EmssnFctrUnit)
    -   Well-To-Tank N2O Emissions Factor (Well2TkN2oEmssnFctr)
    -   Well-To-Tank N2O Emissions Factor Unit (Well2TkN2oEmssnFctrUnit)
    -   Parent Emissions Factor (ParentEmissionFactorId)

        -   CH4 Global Warming Potential (Ch4GlblWarmingPot)
        -   N2O Global Warming Potential (N2oGlblWarmingPot)
    **Calculations**

    Well-To-Tank CO2e Emissions Factor (tCO2e/Kl) = 0 + Well-To-Tank CO2 Emissions Factor × (conversion factor for kg/L based on Well-To-Tank CO2 Emissions Factor Unit)

    + Well-To-Tank CH4 Emissions Factor × (conversion factor for kg/L based on Well-To-Tank CH4 Emissions Factor Unit) × ParentEmissionFactor.CH4 Global Warming Potential

    + Well-To-Tank N2O Emissions Factor × (conversion factor for kg/L based on Well-To-Tank N2O Emissions Factor Unit) × ParentEmissionFactor.N2O Global Warming Potential

-   **Transmission and Distribution CO2e Emissions Factor (tCO2e/MWh) (TrnsmDstrCo2eEmssnMwh)**

    **Input Fields**

    -   Transmission and Distribution CH4 Emissions Factor (TrnsmDstrCh4EmssnFctr)
    -   Transmission and Distribution CH4 Emissions Factor Unit (TrnsmDstrCh4EmssnFctrUnit)
    -   Transmission and Distribution CO2 Emissions Factor (TrnsmDstrCo2EmssnFctr)
    -   Transmission and Distribution CO2 Emissions Factor Unit (TrnsmDstrCo2EmssnFctrUnit)
    -   Transmission and Distribution N2O Emissions Factor (TrnsmDstrN2oEmssnFctr)
    -   Transmission and Distribution N2O Emissions Factor Unit (TrnsmDstrN2oEmssnFctrUnit)
    -   Parent Emissions Factor (ParentEmissionFactorId)

        -   CH4 Global Warming Potential (Ch4GlblWarmingPot)
        -   N2O Global Warming Potential (N2oGlblWarmingPot)
    **Calculations**

    Transmission and Distribution CO2e Emissions Factor (tCO2e/MWh) = 0 + Transmission and Distribution CO2 Emissions Factor × (conversion factor for tonnes/MWh based on Transmission and Distribution CO2 Emissions Factor Unit )

    + Transmission and Distribution CH4 Emissions Factor × (conversion factor for tonnes/MWh based on Transmission and Distribution CH4 Emissions Factor Unit) × ParentEmissionFactor.CH4 Global Warming Potential

    + Transmission and Distribution N2O Emissions Factor × (conversion factor for tonnes/MWh based on Transmission and Distribution N2O Emissions Factor Unit ) × ParentEmissionFactor.N2O Global Warming Potential

-   **Transmission and Distribution CO2e Emissions Factor (tCO2e/Km) (TrnsmDstrCo2eEmssnKm)**

    **Input Fields**

    -   Transmission and Distribution CH4 Emissions Factor (TrnsmDstrCh4EmssnFctr)
    -   Transmission and Distribution CH4 Emissions Factor Unit (TrnsmDstrCh4EmssnFctrUnit)
    -   Transmission and Distribution CO2 Emissions Factor (TrnsmDstrCo2EmssnFctr)
    -   Transmission and Distribution CO2 Emissions Factor Unit (TrnsmDstrCo2EmssnFctrUnit)
    -   Transmission and Distribution N2O Emissions Factor (TrnsmDstrN2oEmssnFctr)
    -   Transmission and Distribution N2O Emissions Factor Unit (TrnsmDstrN2oEmssnFctrUnit)
    -   Parent Emissions Factor (ParentEmissionFactorId)

        -   CH4 Global Warming Potential (Ch4GlblWarmingPot)
        -   N2O Global Warming Potential (N2oGlblWarmingPot)
    **Calculations**

    Transmission and Distribution CO2e Emissions Factor (tCO2e/Km) = ((0 + Transmission and Distribution CO2 Emissions Factor × (conversion factor for kg/km based on Transmission and Distribution CO2 Emissions Factor Unit )

    + Transmission and Distribution CH4 Emissions Factor × (conversion factor for kg/km based on Transmission and Distribution CH4 Emissions Factor Unit) × ParentEmissionFactor.CH4 Global Warming Potential

    + Transmission and Distribution N2O Emissions Factor × (conversion factor for kg/km based on Transmission and Distribution N2O Emissions Factor Unit) × ParentEmissionFactor.N2O Global Warming Potential) / 1000)

-   **Transmission and Distribution CO2e Emissions Factor (tCO2e/Kl) (TrnsmDstrCo2eEmssnKl)**

    **Input Fields**

    -   Transmission and Distribution CH4 Emissions Factor (TrnsmDstrCh4EmssnFctr)
    -   Transmission and Distribution CH4 Emissions Factor Unit (TrnsmDstrCh4EmssnFctrUnit)
    -   Transmission and Distribution CO2 Emissions Factor (TrnsmDstrCo2EmssnFctr)
    -   Transmission and Distribution CO2 Emissions Factor Unit (TrnsmDstrCo2EmssnFctrUnit)
    -   Transmission and Distribution N2O Emissions Factor (TrnsmDstrN2oEmssnFctr)
    -   Transmission and Distribution N2O Emissions Factor Unit (TrnsmDstrN2oEmssnFctrUnit)
    -   Parent Emissions Factor (ParentEmissionFactorId)

        -   CH4 Global Warming Potential (Ch4GlblWarmingPot)
        -   N2O Global Warming Potential (N2oGlblWarmingPot)
    **Calculations**

    Transmission and Distribution CO2e Emissions Factor (tCO2e/Kl) = 0 + Transmission and Distribution CO2 Emissions Factor × (conversion factor for kg/L based on Transmission and Distribution CO2 Emissions Factor Unit)

    + Transmission and Distribution CH4 Emissions Factor × (conversion factor for kg/L based on Transmission and Distribution CH4 Emissions Factor Unit × ParentEmissionFactor.CH4 Global Warming Potential

    + Transmission and Distribution N2O Emissions Factor × (conversion factor for kg/L based on Transmission and Distribution N2O Emissions Factor Unit) × ParentEmissionFactor.N2O Global Warming Potential

-   **Well-To-Tank Transmission and Distribution CO2e Emissions Factor (tCO2e/MWh) (Well2TkTrnsmCo2eEmssnMwh)**

    **Input Fields**

    -   Well-To-Tank Transmission and Distribution CH4 Emissions Factor (Well2TkTrnsmCh4Emssn)
    -   Well-To-Tank Transmission and Distribution CH4 Emissions Factor Unit (Well2TkTrnsmCh4EmssnUnit)
    -   Well-To-Tank Transmission and Distribution CO2 Emissions Factor (Well2TkTrnsmCo2Emssn)
    -   Well-To-Tank Transmission and Distribution CO2 Emissions Factor Unit (Well2TkTrnsmCo2EmssnUnit)
    -   Well-To-Tank Transmission and Distribution N2O Emissions Factor (Well2TkTrnsmN2oEmssn)
    -   Well-To-Tank Transmission and Distribution N2O Emissions Factor Unit (Well2TkTrnsmN2oEmssnUnit)
    -   Parent Emissions Factor (ParentEmissionFactorId)

        -   CH4 Global Warming Potential (Ch4GlblWarmingPot)
        -   N2O Global Warming Potential (N2oGlblWarmingPot)
    **Calculations**

    Well-To-Tank Transmission and Distribution CO2e Emissions Factor = 0 + Well-To-Tank Transmission and Distribution CO2 Emissions Factor × (conversion factor for tonnes/MWh based on Well-To-Tank Transmission and Distribution CO2 Emissions Factor Unit)

    + Well-To-Tank Transmission and Distribution CH4 Emissions Factor × (conversion factor for tonnes/MWh based on Well-To-Tank Transmission and Distribution CH4 Emissions Factor Unit) × ParentEmissionFactor.CH4 Global Warming Potential

    + Well-To-Tank Transmission and Distribution N2O Emissions Factor × (conversion factor for tonnes/MWh based on Well-To-Tank Transmission and Distribution N2O Emissions Factor Unit) × ParentEmissionFactor.N2O Global Warming Potential

-   **Well-To-Tank Transmission and Distribution CO2e Emissions Factor (tCO2e/Km) (Well2TkTrnsmCo2eEmssnKm)**

    **Input Fields**

    -   Well-To-Tank Transmission and Distribution CH4 Emissions Factor (Well2TkTrnsmCh4Emssn)
    -   Well-To-Tank Transmission and Distribution CH4 Emissions Factor Unit (Well2TkTrnsmCh4EmssnUnit)
    -   Well-To-Tank Transmission and Distribution CO2 Emissions Factor (Well2TkTrnsmCo2Emssn)
    -   Well-To-Tank Transmission and Distribution CO2 Emissions Factor Unit (Well2TkTrnsmCo2EmssnUnit)
    -   Well-To-Tank Transmission and Distribution N2O Emissions Factor (Well2TkTrnsmN2oEmssn)
    -   Well-To-Tank Transmission and Distribution N2O Emissions Factor Unit (Well2TkTrnsmN2oEmssnUnit)
    -   Parent Emissions Factor (ParentEmissionFactorId)

        -   CH4 Global Warming Potential (Ch4GlblWarmingPot)
        -   N2O Global Warming Potential (N2oGlblWarmingPot)
    **Calculations**

    Well-To-Tank Transmission and Distribution CO2e Emissions Factor = ((0 + Well-To-Tank Transmission and Distribution CO2 Emissions Factor × (conversion factor for kg/km based on Well-To-Tank Transmission and Distribution CO2 Emissions Factor Unit)

    + Well-To-Tank Transmission and Distribution CH4 Emissions Factor × (conversion factor for kg/km based on Well-To-Tank Transmission and Distribution CH4 Emissions Factor Unit) × ParentEmissionFactor.CH4 Global Warming Potential

    + Well-To-Tank Transmission and Distribution N2O Emissions Factor × (conversion factor for kg/km based on Well-To-Tank Transmission and Distribution N2O Emissions Factor Unit) × ParentEmissionFactor.N2O Global Warming Potential) / 1000)

-   **Well-To-Tank Transmission and Distribution CO2e Emissions Factor (tCO2e/Kl) (Well2TkTrnsmCo2eEmssnKl)**

    **Input Fields**

    -   Well-To-Tank Transmission and Distribution CH4 Emissions Factor (Well2TkTrnsmCh4Emssn)
    -   Well-To-Tank Transmission and Distribution CH4 Emissions Factor Unit (Well2TkTrnsmCh4EmssnUnit)
    -   Well-To-Tank Transmission and Distribution CO2 Emissions Factor (Well2TkTrnsmCo2Emssn)
    -   Well-To-Tank Transmission and Distribution CO2 Emissions Factor Unit (Well2TkTrnsmCo2EmssnUnit)
    -   Well-To-Tank Transmission and Distribution N2O Emissions Factor (Well2TkTrnsmN2oEmssn)
    -   Well-To-Tank Transmission and Distribution N2O Emissions Factor Unit (Well2TkTrnsmN2oEmssnUnit)
    -   Parent Emissions Factor (ParentEmissionFactorId)

        -   CH4 Global Warming Potential (Ch4GlblWarmingPot)
        -   N2O Global Warming Potential (N2oGlblWarmingPot)
    **Calculations**

    Well-To-Tank Transmission and Distribution CO2e Emissions Factor = 0 + Well-To-Tank Transmission and Distribution CO2 Emissions Factor × (conversion factor for kg/L based on Well-To-Tank Transmission and Distribution CO2 Emissions Factor Unit)

    + Well-To-Tank Transmission and Distribution CH4 Emissions Factor × (conversion factor for kg/L based on Well-To-Tank Transmission and Distribution CH4 Emissions Factor Unit) × ParentEmissionFactor.CH4 Global Warming Potential

    + Well-To-Tank Transmission and Distribution N2O Emissions Factor × (conversion factor for kg/L based on Well-To-Tank Transmission and Distribution N2O Emissions Factor Unit) × ParentEmissionFactor.N2O Global Warming Potential


