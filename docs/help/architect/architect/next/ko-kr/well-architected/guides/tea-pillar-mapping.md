---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 119ccc5209ebfd2ce40ea478b5894090fb7f6f42a7fe4945796bd05bcae88597
title: 레거시 프레임워크 매핑
collection: architect
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/architect/next/ko-kr/well-architected/guides/tea-pillar-mapping.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/tea-pillar-mapping.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: b483d688b17f86904d44a73a00a9ebb75c0d3b2a57f94ab780ea1def5a1f5529
products:
  - 잘 설계된 프레임워크
  - Architect Site Content Repo
---
# 레거시 프레임워크 매핑

<br/>

기존의 잘 설계된 프레임워크는 **신뢰할 수 있는**, **쉬운**, **적응 가능한** 세 가지 기능을 기반으로 구성되었습니다. 각 기능에는 별도의 하위 기둥이 있습니다. 현재 프레임워크는 해당 지침을 5개의 기둥으로 재구성합니다. 이 페이지에서는 각 레거시 하위 기둥을 단일 파일로 매핑합니다. 이 파일의 지침은 이제 **가장 직접적으로 다루어집니다**. 따라서 기존 개념에서 현재의 홈으로 바로 이동할 수 있습니다.

각 대상은 라이브 페이지에 연결됩니다. 새 프레임워크는 하나 이상의 기둥에 여러 하위 기둥을 분할하므로 기본(가장 많이 지정된) 홈을 연결하고 노트에서 보조 홈을 콜아웃합니다.

<div style="width: 95%; margin: 0 auto;">

## 신뢰할 수 있음

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">하위 기둥</th><th style="width: 33%;">현재 가장 많은 대상</th><th style="width: 45%;">노트</th></tr>
</thead>
<tbody>
<tr><td><strong>보안</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/trust">신뢰</a></td><td>조직, 세션 및 데이터 보안, Agentforce 에이전트-사용자 인증 및 데이터 노출 기능으로 확장</td></tr>
<tr><td><strong>신뢰할 수 있는</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/reliability">신뢰성</a></td><td>가용성, 성능 및 확장성, Scale Center 및 ApexGuru를 추가합니다. 데이터 수명 주기 측면도 <a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization">자원 및 비용 최적화</a>에 표시됩니다.</td></tr>
<tr><td><strong>호환</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/fairness">공정함</a></td><td>윤리적 표준, AI 공정성, 접근성, 개인 정보 보호 권리 <a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/trust">Trust</a>에서 법적 준수 및 데이터 보존 유지</td></tr>
</tbody>
</table>

## 쉬움

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">하위 기둥</th><th style="width: 33%;">현재 가장 많은 대상</th><th style="width: 45%;">노트</th></tr>
</thead>
<tbody>
<tr><td><strong>의도</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/operational-excellence">작업 우수성</a></td><td>전략, 우선 순위, 거버넌스 유지 보수 및 가독성은 <a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization">자원 및 비용 최적화</a>에서 실시간으로 제공됩니다.</td></tr>
<tr><td><strong>자동</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/operational-excellence">작업 우수성</a></td><td>프로세스 설계 및 데이터 무결성. 대량 처리/쿼리 메커니즘과 비즈니스 가치/ROI가 <a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization">자원 및 비용 최적화</a>로 이동합니다.</td></tr>
<tr><td><strong>참여</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/fairness">공정함</a></td><td>자산 관련 UX(폼 팩터/장치 등가, 양식 인식 부하, 의도적인 앱 내 지침)는 공정성에 있습니다.</td></tr>
</tbody>
</table>

## 적응 가능

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">하위 기둥</th><th style="width: 33%;">현재 가장 많은 대상</th><th style="width: 45%;">노트</th></tr>
</thead>
<tbody>
<tr><td><strong>항력</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/operational-excellence">작업 우수성</a></td><td>응용 프로그램 수명 주기 관리, 운영 사고 응답 재해 복구 / 연속성은 <a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/reliability">신뢰성</a>, 보안 사고 대응 및 <a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/trust">Trust</a>로 이동합니다.</td></tr>
<tr><td><strong>공합 가능</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization">자원 및 비용 최적화</a></td><td>우려 사항 및 아키텍처 효율성 분리 메시징/이벤트 및 API 관리는 <a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/integration-patterns">통합 패턴</a>에서 실시간으로 제공되며, 패키징은 <a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/operational-excellence">운영적 우수성</a>입니다.</td></tr>
</tbody>
</table>

</div>

---

## 이 지도를 읽는 방법

- **"Now Most Addressed In"** 는 해당 하위 기둥의 지침이 현재 적용되는 단일 파일입니다. 주제가 표시되는 곳이 아닙니다.
- 하위 기둥이 의도적으로 기둥 간에 분할된 경우(예: Legal Adherence: infrastructure/security in Trust, personal rights in Fairness) 노트에서 **분할**이 호출됩니다.
- **참여(정소화 및 도움이 되는)** 는 공정성에 대한 공정성 관련 지침(응답/폼 팩터 동등성, 양식 인지 부하, 의도적인 앱 내 지침)을 제공합니다.
