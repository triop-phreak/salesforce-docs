---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60325faf119eeaaa209e9647614ef7ab64c7e181101eb56c6f4d52ad76d25b7b
title: Tableau의 AI 및 Einstein 트러스트 레이어
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/tableau/tableau_gai_einstein_trust_layer.md
canonical_url: https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust_layer.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df92c610680743c1502d9342705c136b8b034db34060ab954541dbd9f0b289c9
description: Details the six Einstein Trust Layer security controls protecting customer data in Tableau Cloud AI features.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau의 AI 및 Einstein 트러스트 레이어

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

회사 기밀과 고객 데이터가 있는 생성형 AI를 신뢰하면서도 생성형 AI의 이점과 균형을 맞추는 것은 오늘날에도 여전히 어려운 과제입니다. Einstein 트러스트 레이어는 Salesforce 플랫폼에 내장된 안전한 AI 아키텍처입니다. 이는 생성형 AI 솔루션을 탐색하는 동안 회사를 안전하게 보호하는 데 사용되는 일련의 계약, 보안 기술, 데이터 및 개인 정보 보호 제어 기능입니다.

Tableau의 AI는 Einstein 트러스트 레이어를 기반으로 구축되었으며 모든 보안, 거버넌스 및 신뢰 기능을 상속합니다.

<table style="width: auto;" class="table--stripes"><colgroup><col style="width: 158px;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/tableau/ko-kr/Img/trust_layer_zero_data_retention_GAI.png" alt="제로 데이터 보존"></p></td><td><p><b>제로 데이터 보존 정책</b></p><p>귀하의 데이터는 타사 LLM에 보관되지 않습니다. 당사는 Open AI 및 Azure Open AI와 협력하여 제로 데이터 보존 정책을 시행합니다.</p><ul><li><p>어떤 데이터도 LLM 모델 교육이나 제품 개선에 사용되지 않습니다.</p></li><li><p>어떤 데이터도 Tableau 외부에 보관되지 않습니다.</p></li><li><p>LLM으로 전송된 데이터를 열람하는 사람은 없습니다.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/ko-kr/Img/trust_layer_secure_data_retrieval_GAI.png" alt="안전한 데이터 검색"></td><td><p><b>안전한 데이터 검색을 통한 동적 근거 제공</b></p><ul><li><p>Tableau 데이터의 관련 정보는 컨텍스트를 제공하기 위해 프롬프트와 병합됩니다.</p></li><li><p>프롬프트의 근거가 되는 Tableau 데이터의 안전한 데이터 검색을 위해 프롬프트는 실행하는 사용자의 사용 권한에 따라 달라집니다.</p></li><li><p>안전한 데이터 검색은 Tableau 데이터 원본의 근거 데이터를 병합할 때 사용자 사용 권한 및 필드 수준 보안을 위한 모든 표준 Tableau 역할 기반 제어를 그대로 유지합니다.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/ko-kr/Img/trust_layer_prompt_defense_GAI.png" alt="신속한 방어"></td><td><p><b>신속한 방어</b></p><ul><li><p>시스템 정책은 오해의 소지가 있는 정보를 제한하고 LLM에 의한 의도하지 않거나 유해한 결과가 발생할 가능성을 줄이는 데 도움이 됩니다.</p></li><li><p>LLM은 분석적인 답변을 생성하기 위해 어떠한 계산도 수행하지 않습니다.</p></li><li><p>시스템 정책은 다양한 생성형 AI 기능 및 사용 사례에 따라 달라질 수 있습니다.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/ko-kr/Img/trust_layer_data_masking_GAI.png" alt="데이터 마스킹"></td><td><p><b>패턴 기반 데이터 마스킹</b></p><ul><li><p>LLM에 프롬프트를 보내기 전에 민감한 데이터가 감지되어 마스킹될 수 있습니다.</p></li><li><p>데이터 마스킹은 여러 지역과 언어를 지원합니다.</p></li></ul><p>데이터 마스킹에 대한 자세한 내용은 Salesforce 도움말에서 <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_lang_region.htm&amp;type=5" target="_blank">Einstein 트러스트 레이어 지역별 언어 지원(영문)</a> 및 <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_mask_select.htm&amp;type=5" target="_blank">마스킹할 데이터 선택(영문)</a>을 참조하십시오.</p></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/ko-kr/Img/trust_layer_toxicity_GAI.png" alt="유독성 점수"></td><td><p><b>유독성 점수</b></p><ul><li><p>Einstein 트러스트 레이어는 콘텐츠의 유독성 점수를 매깁니다.</p></li><li><p>유독성 점수는 감사 추적의 일부로 Data Cloud에 기록되고 저장됩니다.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/ko-kr/Img/trust_layer_auditing_GAI.png" alt="감사"></td><td><b>감사</b><p>Tableau+에서만 사용 가능</p><ul><li><p>프롬프트, 응답 및 신뢰 신호는 Data Cloud에 기록되고 저장됩니다.</p></li><li><p>피드백은 프롬프트 템플릿을 개선하는 데 사용될 수 있습니다.</p></li><li><p>분석용으로 미리 작성된 보고서와 대시보드를 제공합니다.</p></li></ul><p>감사 추적에 대한 자세한 내용은 Salesforce 도움말에서 <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback.htm&amp;type=5" target="_blank">Einstein 감사 및 피드백 데이터(영문)</a>를 참조하십시오.</p></td></tr></tbody></table>