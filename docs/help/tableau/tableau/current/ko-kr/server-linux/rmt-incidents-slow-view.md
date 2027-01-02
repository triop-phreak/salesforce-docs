---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e7894ca339e4ce5a54a0479819b90800114bd8cc646ef27ae3e2f3f6beff95a
title: 뷰 성능 저하
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-incidents-slow-view.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-incidents-slow-view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77a95d72f9528918f9417e8d6af7415514a682a255c935030564d44910f1d0a4
description: Understand and configure slow view incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 뷰 성능 저하 인시던트

_뷰 성능 저하_ 인시던트는 뷰 요청을 로드하는 데 소요되는 시간이 너무 긴 경우 트리거됩니다.

기본적으로 뷰 성능 저하 인시던트는 뷰 요청을 로드하는 데 1분 이상 소요되는 경우 경고를 트리거합니다.

## 뷰 성능 저하 인시던트 임계값 구성

뷰 성능 저하 인시던트의 임계값을 설정하려면 **관리** 메뉴에서 **구성**을 선택하고 **인시던트** 탭으로 이동합니다.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>키</th><th>필수?</th><th>설명</th></tr></thead><tbody><tr><td><b>심각도</b></td><td>필수</td><td><p><a href="https://help.tableau.com/current/server-linux/ko-kr/rmt-incidents-index-incidents.htm#incident-severity-levels">인시던트 심각도 수준</a>을 참조하십시오.</p></td></tr><tr><td><b>기간</b></td><td>필수</td><td>쿼리 성능 저하로 간주되는 최소 기간입니다. 값은 초 단위를 사용합니다.</td></tr><tr><td><b>Tableau 사용자</b></td><td>필수</td><td><p>이 임계값은 뷰를 요청하는 특정 사용자나 모든 사용자에게 적용할 수 있습니다. 기본값은 <b>모든 사용자</b>입니다.</p></td></tr><tr><td><b>콘텐츠</b></td><td>필수</td><td><p>콘텐츠에는 통합 문서와 뷰가 포함됩니다. 이 임계값을 단일 뷰 또는 모든 뷰에 적용할 수 있습니다. 통합 문서가 지정된 경우 해당 통합 문서의 모든 뷰에 임계값이 적용됩니다. 뷰를 지정하려면 공유 URL을 사용합니다. 자세한 내용은 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/embed_structure.htm">뷰 URL 구조</a>를 참조하십시오.<br>예외를 지정하여 특정 뷰 또는 통합 문서를 제외할 수도 있습니다.</p><p>기본값은 <b>모든 뷰</b>입니다.</p></td></tr></tbody></table>

뷰 요청당 하나의 인시던트만 만들어집니다. Resource Monitoring Tool는 모든 인시던트 트리거를 평가합니다. 여러 트리거가 특정 뷰 요청과 일치하는 경우 우선 순위 및 특정 순서로 트리거 순위가 지정됩니다. 순위가 가장 높은 트리거가 인시던트를 만드는 데 사용됩니다.

예를 들어 심각도가 중요인 트리거는 심각도가 경고인 트리거보다 순위가 높습니다.