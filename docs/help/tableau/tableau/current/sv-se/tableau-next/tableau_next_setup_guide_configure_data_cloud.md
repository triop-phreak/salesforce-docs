---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 910c0bf49e53582a024f3f6fb9f35c090a3fd8498c5c6a49148595fcc8019303
title: "Steg 2: Konfigurera Data Cloud och aktivera Tableau Next"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau-next/tableau_next_setup_guide_configure_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_configure_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eded0992e27ad677e0955ab8a4a7f9c723a6e91a6ec57aa91c890e520bb37c1a
description: "Step 2 of Tableau Next setup: configure Data 360 and enable Tableau Next."
products:
  - Tableau Next
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 2: Konfigurera Data Cloud och aktivera Tableau Next

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

**Vem utför det här steget?** Salesforce-administratör eller användare med administratörsbehörighet för Tableau Next.

**Om det här steget:** Tableau Next använder Data 360 att lagra och hantera alla data. När Data 360 konfigurerats och Tableau Next aktiverats måste användarna tilldelas lämpliga behörighetsuppsättningar för bådadera.

**Obs!** Det här steget konfigurerar bara Data 360, det lägger inte till några data. Data krävs för att använda Tableau Next och läggs till längre fram i den här guiden.

## Aktivera Tableau Next i Salesforce-konfigurationen

**Varför:** Det här steget aktiverar Tableau Next, vilket måste göras innan du kan lägga till behörigheter, funktioner och data för Tableau Next.

Så här går det till

1. I rutan Snabbsökning i Konfiguration skriver du `Tableau Next` och väljer sedan Tableau Next\-konfiguration.
2. Aktivera Tableau Next.
3. Från Tableau Next väljer du Administration i det nedre vänstra hörnet.
4. Klicka på Inställningar.
5. Aktivera reglaget för Betakopplingar.

Om Tableau Next redan är aktiverat kan det hända att någon i organisationen redan har konfigurerat marknadsföringsprestanda för Marketing Cloud.

## Tilldela behörighetsuppsättningar för Data 360 och Tableau Next till användare

**Varför:** Användarna måste ha både Data 360- och Tableau Next\-behörigheter för att komma åt data i Tableau Next. De olika behörighetsuppsättningarna för Tableau Next mappar till motsvarande behörighetsuppsättningar för Data 360 och styr vad användarna kan göra i Tableau Next och Data 360. I det här steget tilldelar du användare behörighetsuppsättningar för både Tableau Next och Data 360.

Mer information om de licenser som krävs för dessa behörighetsuppsättningar finns i [Tableau Next\-behörighetsuppsättningar och -licenser](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5).

<table style="width: 100%;border-top-left-radius: ;border-top-right-radius: ;border-bottom-right-radius: ;border-bottom-left-radius: ;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Behörighetsuppsättning för <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">Beskrivning av behörighetsuppsättning för <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">Krav på behörighetsuppsättning för Data 360</td></tr><tr><td>Tableau Unmetered-administratör</td><td>Tillåter behörighet för <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-konfiguration och redigeringsbehörighet för <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-funktioner i produktionsmiljön. Åtkomsten omfattar arbetsbelastningar för analytiska insikter och agentanalys utan begränsning.</td><td>Data Cloud-arkitekt</td></tr><tr><td>Plattformsanalytiker för Tableau Unmetered</td><td>Tillåter redigeringsbehörighet för <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-funktioner i produktionsorganisationer. Åtkomsten omfattar arbetsbelastningar för analytiska insikter och agentanalys utan begränsning.</td><td>Data Cloud-arkitekt</td></tr><tr><td>Självbetjäningsanalytiker för Tableau Unmetered</td><td>Tillåter redigeringsbehörighet för <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-funktioner i personliga organisationer och skrivskyddad åtkomst i produktionsorganisationer. Åtkomsten omfattar arbetsbelastningar för analytiska insikter och agentanalys utan begränsning.</td><td>Data Cloud-användare</td></tr><tr><td>Självbetjäningskonsument för Tableau Unmetered</td><td>Tillåter skrivskyddad åtkomst till <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-funktioner. Åtkomsten omfattar arbetsbelastningar för analytiska insikter och agentanalys utan begränsning.</td><td>Data Cloud-användare</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-konsument (obegränsad)</td><td>Användaren kan visa instrumentpaneler, arbetsböcker och mätvärden i <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>. Åtkomsten omfattar arbetsbelastningar för analytiska insikter och agentanalys utan begränsning.</td><td>Data Cloud-användare</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-administratör</td><td>Användaren kan konfigurera <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> och tilldela användarbehörigheter och har redigeringsbehörighet för <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-funktioner i produktionsmiljön.</td><td>Data Cloud-arkitekt</td></tr><tr><td>Plattformsanalytiker för <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>Användaren har redigeringsbehörighet för <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-funktioner i produktionsmiljön.</td><td>Data Cloud-arkitekt</td></tr><tr><td>Självbetjäningsanalytiker för <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>Användaren kan visa instrumentpaneler, arbetsböcker och mätvärden i <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Data Cloud-användare</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-konsument</td><td>Användaren kan visa instrumentpaneler, arbetsböcker och mätvärden i <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Data Cloud-användare</td></tr><tr><td>Begränsad <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-konsument</td><td>Användaren har läsbehörighet för intelligenta <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-appar.</td><td>Data Cloud-användare</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-inkluderad app</td><td>. Användaren kan visa färdigpaketerade <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-analyser.</td><td>Data Cloud-användare</td></tr></tbody></table>

Så här går det till

Innan du tilldelar behörigheter bör du skapa en lista över användare och använda tabellen ovan för att kartlägga vilken Tableau Next\-behörighetsuppsättning och motsvarande Data Cloud-behörighetsuppsättning som varje användare behöver.

1. I rutan Snabbsökning i Konfiguration skriver du `Users` och väljer sedan Användare.
2. Välj en användare och klicka på Tilldelning av behörighetsuppsättningar.
3. Klicka på Redigera tilldelningar.
4. Välj en Tableau Next\-behörighetsuppsättning för användaren från tabellen ovan.
5. Välj behörighetsuppsättningen Data Cloud-arkitekt och klicka på Lägg till.
6. Välj behörighetsuppsättningen Tableau Next\-administratör eller Obegränsad Tableau Next\-administratör och klicka på Lägg till.
7. Spara arbetet.

Upprepa det här steget för alla användare på listan.

### Lägga till användare efter behörighetsuppsättning

Om du behöver tilldela behörigheter till ett stort antal användare kan du lägga till flera användare i en behörighetsuppsättning samtidigt. Om du vill göra det måste du gruppera användarna efter de behörighetsuppsättningar de behöver i Tableau Next och Data 360 och sedan lägga till de här användarna i behörighetsuppsättningarna Plattformsanalytiker för Tableau Next och Data 360-arkitekt.

1. I rutan Snabbsökning i Konfiguration skriver du `Permission` och väljer Behörighetsuppsättningar.
2. Välj lämplig Tableau Next\-behörighetsuppsättning.
3. Klicka på Hantera tilldelningar.
4. Klicka på Lägg till tilldelningar.
5. Välj en eller flera användare genom att markera rutan bredvid deras namn.
6. Klicka på Tilldela.
7. Utför de här stegen igen för samma användare och välj lämplig behörighetsuppsättning för Data Cloud.

## Du är klar!

Grattis! Nu har du Data Cloud och Tableau Next i Salesforce-organisationen och användare med Data Cloud- och Tableau Next\-behörigheter. Du lägger till data i Data Cloud i ett senare steg. Gå vidare till nästa steg för att konfigurera funktioner som lyfter till Tableau Next nya höjder.

_Fortsätt till_ [Steg 3: Aktivera generativ AI](https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_enable_gen_ai.htm)

## Resurser

- [Behörighetsuppsättningar för Data Cloud (på engelska)](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Konfiguration av datakälla i Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5)
- [Tableau Next\-behörighetsuppsättningar och -licenser](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) och [Tilldela en användare en behörighetsuppsättning för Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)
- Video: [Tableau Next Admin Setup](https://salesforce.vidyard.com/watch/2uKhbtkYpmmxQ67zkZhGjV) (på engelska)