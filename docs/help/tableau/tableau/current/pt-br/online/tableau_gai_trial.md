---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56bb0cdf48cb3c8326069103e3069629e8a0e95f303b93ab4d4df3fad81acf9b
title: Experimentar o Tableau Agent no Pulse
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/tableau_gai_trial.md
canonical_url: https://help.tableau.com/current/online/pt-br/tableau_gai_trial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 446711d1dccc6e322dd09d248cd752902309d31f77ee47fa7b0133b6687e4cbb
description: Try Tableau Agent in Pulse for a limited time on an existing Tableau Cloud site.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Experimentar o Tableau Agent no Pulse

**Observação:** o Enhanced Q&A (Discover) foi renomeado para Tableau Agent no Pulse.A funcionalidade permanece a mesma.Apenas o nome foi alterado.Você verá a mudança do nome nas próximas versões.

O Experimentar a IA é um período de avaliação de 60 dias de recursos selecionados do Tableau Agent para sites existentes do Tableau Cloud.O Tableau Agent no Pulse está incluído nesta avaliação.Com o Tableau Agent no Pulse, seus usuários têm uma maneira casual de explorar grupos de métricas e obter informações.Durante a avaliação, não há limite para o número de perguntas que seus usuários podem fazer.Para obter mais informações sobre o Tableau Agent no Pulse, consulte [Faça perguntas e descubra informações no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm).

Fora da avaliação, o Tableau Agent no Pulse exige uma licença da edição Tableau+.Após o término do período de avaliação, entre em contato com seu representante de vendas para adquirir uma licença do Tableau+ e conceder acesso contínuo aos seus usuários.

Experimente a IA é a única maneira de testar o Tableau Agent no Pulse em um site do Tableau existente.O Experimente a IA não oferece acesso a outros recursos de IA no Tableau, como o Tableau Agent na criação na Web ou o Tableau Agent em painéis.A única maneira de testar esses recursos da IA no Tableau é com um teste de um novo site do Tableau Cloud.Não há uma maneira de testar esses recursos em um site do Tableau existente.Para obter mais informações, consulte [Ative a IA no Tableau com uma nova avaliação de site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm#GenAI_trial).

Os dois recursos adicionais da IA no Tableau para Tableau Pulse são resumos de informações e correspondência semântica ao fazer perguntas.Esses recursos estão disponíveis sem uma licença da edição Tableau+, portanto, você não precisa Experimentar a IA para ativá-los.

## Como a IA no Tableau protege seus dados

O Tableau Agent no Pulse é baseado na camada de confiança do Einstein do Salesforce, que mantém seus dados seguros.Além disso, o Tableau Agent no Pulse utiliza o Azure OpenAI para garantir a residência de dados e o dimensionamento geográfico.A camada de confiança do Einstein detecta dados confidenciais, como informações de identificação pessoal (PII), e mascara automaticamente essas PII antes de enviar prompts ao grande modelo de linguagem (LLM).Seus dados não são retidos pelo provedor de LLM nem usados para treinar o LLM.Para saber mais sobre como a IA no Tableau protege seus dados, consulte [IA no Tableau e o uso de dados](https://help.tableau.com/current/tableau/pt-br/tableau_gai_data.htm), [IA no Tableau e a confiança](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust.htm)e [IA no Tableau e a camada de confiança Einstein](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust_layer.htm).

A Camada de confiança do Einstein coleta dados de prompt e resposta, bem como dados de feedback.Essas informações são armazenadas de forma segura no Salesforce Data 360 para fins de auditoria, mas não são compartilhadas com o provedor de LLM.Para saber mais sobre os dados que a Camada de confiança do Einstein coleta, consulte [Sobre dados generativos de auditoria e feedback de IA](https://help.salesforce.com/s/articleView?language=pt_BR&id=ai.generative_ai_feedback_about.htm&type=5).

## Iniciar sua avaliação do Tableau Agent no Pulse

Antes de iniciar a avaliação, verifique se o Tableau Pulse já está configurado no site.Para saber como ativar o Tableau Pulse, consulte [Configurar seu site para o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm).

Não há como pausar o teste depois que ele começa.Mesmo que você desative o Tableau Agent no Pulse ou desative totalmente o Tableau Pulse, a avaliação continuará em execução.

1. No menu de navegação do Tableau Cloud, selecione Configurações.
2. Em IA no Tableau > Experimentar a IA, selecione Iniciar avaliação gratuita.Iniciar a avaliação ativa o Tableau Agent no Pulse, bem como o Tableau Agent no Tableau Prep para o seu site.Para obter mais informações sobre o Tableau Agent no Tableau Prep, consulte [Primeiros passos com o Tableau Agent](https://help.tableau.com/current/prep/pt-br/prep_einstein.htm#launch-tableau-agent).
3. Na parte superior da página Configurações, selecione Salvar.

Não há nenhuma configuração adicional necessária para a avaliação.A IA no Tableau é alimentada pela IA generativa do Einstein no Salesforce, mas você não precisa conectar seu site de Tableau ao Salesforce durante a avaliação.A avaliação se conecta automaticamente a uma organização compartilhada do Salesforce, da mesma forma que os resumos de informações do Tableau Pulse são gerados.

### Próximas etapas após o término da avaliação

Os usuários perdem o acesso ao Tableau Agent no Pulse quando a avaliação termina.Se os usuários interagirem com resumos de e-mail antigos que tenham links para o Tableau Agent no Pulse, esses links não iniciarão mais a experiência do Tableau Agent no Pulse.Durante o teste, quando o Tableau Agent no Pulse responde a uma pergunta, ele cria métricas automaticamente e sugere que os usuários sigam essas métricas.Os usuários retêm acesso a quaisquer métricas criadas durante a avaliação.

Você pode comprar uma licença da edição do Tableau+ para dar aos usuários acesso contínuo ao Tableau Agent no Pulse.Se você comprar uma licença da edição do Tableau+, receberá uma organização do Salesforce dedicada para potencializar o Tableau Agent no Pulse.Nesse ponto, você conectará seu site do Tableau à sua organização dedicada do Salesforce.Para obter informações sobre como configurar sua organização do Salesforce e conectá-la ao Tableau após a avaliação, consulte [Configurar sites do Tableau Cloud para IA](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm#GenAI_config_SF_Tab).

## Limitar a avaliação a grupos de usuários específicos (opcional)

Por padrão, o Tableau Agent no Pulse está disponível para todos os usuários em seu site.Se você quiser que apenas um subconjunto de seus usuários possa testar o Tableau Agent no Pulse, limite o acesso a grupos de usuários específicos.

1. No menu de navegação do Tableau Cloud, selecione Configurações.
2. Em IA no Tableau > Configurações de IA por recurso, selecione o menu Ações (...) para Tableau Agent no Pulse: descobrir informações mais profundas com análise conversacional.
3. Selecione Acesso do usuário.
4. Selecione os grupos de usuários aos quais quer limitar o acesso e selecione Aplicar.
5. Na parte superior da página Configurações, selecione Salvar.

## Integrar seus usuários

Para que seus usuários aproveitem ao máximo o Tableau Agent no Pulse, certifique-se de que eles estejam acompanhando as métricas que podem explorar e ajude-os a entender os tipos de perguntas que podem fazer.

- Para obter informações sobre como criar definições e métricas, consulte [Criar métricas com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm).
- Para obter informações sobre como adicionar seguidores às métricas, consulte [Gerenciar seguidores](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#Manage).
- Para obter informações sobre como acessar o Tableau Agent no Pulse, consulte [Explorar grupos de métricas com o Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm#Explore).
- Para obter informações sobre os tipos de perguntas que o Tableau Agent no Pulse pode responder, consulte [Exemplo de perguntas para o Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm#example-questions).