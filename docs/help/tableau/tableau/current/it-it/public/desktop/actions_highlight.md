---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a82e26e2407ec9e94fc6079aee82f67139d5747da847b9796b69c53b507dd1df
title: Azioni di evidenziazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/actions_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/actions_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12689308229835b46261a24d43eec6baf986d94eac3c1138832868708c4c0c88
description: Use highlight actions to call attention to related marks by coloring them and dimming all others.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Azioni di evidenziazione

Le azioni di evidenziazione ti consentono di richiamare l’attenzione sugli indicatori di interesse mettendo in risalto gli indicatori specifici oscurando tutti gli altri. Puoi evidenziare gli indicatori nella vista utilizzando numerosi strumenti. Ad esempio, puoi selezionare manualmente gli indicatori da evidenziare, usare la legenda per selezionare gli indicatori correlati, usare l’evidenziatore per cercare gli indicatori nel contesto o creare un’azione di evidenziazione avanzata.

La seguente tabella descrive i diversi metodi che puoi utilizzare per evidenziare gli indicatori in una vista, una dashboard o una storia.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Metodo di evidenziazione</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vantaggi</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Quando potresti utilizzarlo</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/public/desktop/it-it/inspectdata_pan_zoom.htm#Select" class="xref">Selezionare gli indicatori</a></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Seleziona manualmente un gruppo di indicatori da evidenziare in una vista.</li><li><p>La selezione viene salvata con la cartella di lavoro.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Quando desideri evidenziare manualmente una selezione di indicatori e oscurare tutti gli altri.</li><li><p>Funziona correttamente con piccoli domini o viste con una piccola quantità di dati.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Legende</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Supporta l’evidenziazione unidirezionale e bidirezionale.</li><li><p>Evidenzia con colore, dimensione o forma.</p></li><li><p>Puoi disattivare o attivare l’opzione di evidenziazione per le cartelle di lavoro o per i fogli dalla barra degli strumenti.</p></li><li><p>La tua selezione viene salvata con la cartella di lavoro e può essere inclusa nelle dashboard, nelle storie e durante la pubblicazione.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Quando desideri concentrarti sulla selezione dei membri in una vista e oscurare tutti gli altri.</li><li><p>Quando desideri evidenziare utilizzando solo la legenda o la legenda e la vista.</p></li><li><p>Funziona correttamente con piccoli domini o viste con una piccola quantità di dati.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Evidenziatore</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Cerca i punti di dati in una vista utilizzando le parole chiave o selezionali da un elenco a discesa.</li><li><p>Evidenzia gli indicatori mantenendo il contesto di altri punti di dati.</p></li><li><p>I valori vengono aggiornati automaticamente all’aggiornamento dei dati sottostanti.</p></li><li><p>Gli evidenziatori aggiunti ai fogli di lavoro vengono visualizzati anche sulle dashboard e sulle storie.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Quando desideri evidenziare un indicatore o un gruppo di indicatori per un campo distinto incluso nella vista.</li><li><p>Quando desideri eseguire confronti ad hoc con l’evidenziazione immediata.</p></li><li><p>Funziona bene con domini di grandi dimensioni e grandi quantità di dati.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Azioni (solo <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Evidenzia i dati in base ai criteri definiti.</li><li><p>Specifica i fogli di origine e di destinazione da evidenziare.</p></li><li><p>Specifica i campi da utilizzare per l’evidenziazione.</p></li><li><p>Puoi specificare diversi tipi di azioni da eseguire con lo stesso clic (ad esempio, filtro ed evidenziazione).</p></li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>Quando desideri creare l’esplorazione interattiva in una dashboard.</li><li><p>Quando desideri evidenziare i punti di dati in una dashboard utilizzando campi specifici.</p></li></ul></td></tr></tbody></table>

## Altri articoli in questa sezione