---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 823d2d255b8711c96d5815a1600831f17a9260fb55e048e9a2e36624a2da6f10
title: 패턴 및 안티 패턴
collection: architect
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/architect/next/ko-kr/well-architected/guides/patterns-and-anti-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/patterns-and-anti-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 87687a9558a9af9242cef8b9360ce691938721be104d8fdd28fcfe326b163978
products:
  - 잘 설계된 프레임워크
  - Architect Site Content Repo
---
# 패턴 및 안티 패턴 탐색기


건전하게 설계된 프레임워크의 6가지 기둥에 따라 구성된 검증된 아키텍처 패턴(✅) 및 피할 수 있는 일반적인 함정(⚡️)

---

## Trust

최신 보안, 최소 권한 액세스, 개인 정보 보호 제어, 명확한 거버넌스를 통해 솔루션, 데이터, 사용자를 보호합니다.

<table>
<tr>
<th colspan="3">Trust - 패턴 및 안티 패턴</th>
</tr>
<tr>
<td><b>ID &amp; 액세스</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/trust-identity-access-patterns">인증, 인증, 중요 영향 계정, ID 수명 주기</a></li></ul></td>
<td><b>데이터 보호 및 개인 정보 보호</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/trust-data-protection-patterns">데이터 분류, 암호화, 마스킹, 설계별 개인 정보 보호, 데이터 보존</a></li></ul></td>
<td><b>규정 준수 및 거버넌스</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/trust-compliance-patterns">규제 준수, 감사 추적, 보안 조치, 위험 관리</a></li></ul></td>
</tr>
<tr>
<td><b>사고 대응</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/trust-incident-response-patterns">검출, 분류, 포렌식, 복구, 사고 후 검토</a></li></ul></td>
<td><b>공유 책임</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/trust-shared-responsibility-patterns">플랫폼과 고객의 책임, 인증, 규정 준수 범위 비교</a></li></ul></td>
<td></td>
</tr>
</table>

---

## 신뢰도

지속적인 가용성, 중단 시 신속한 복구, 예기치 않은 수요 시 확장할 수 있는 용량을 위해 설계합니다.

<table>
<tr>
<th colspan="3">신뢰성 - 패턴 및 안티 패턴</th>
</tr>
<tr>
<td><b>가용성 및 성능</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/reliability-availability-performance-patterns">리스크 관리, 장애 완화, SLO, 고가용성, 대기 시간, 처리량</a></li></ul></td>
<td><b>확장성 및 용량</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/reliability-scalability-patterns">데이터 모델링, 데이터 볼륨, 대량 로드, 총괄자 제한, 수평 확장</a></li></ul></td>
<td><b>재해 복구</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/reliability-disaster-recovery-patterns">백업 및 복원, 무중단 업무 운영, RPO/RTO, 중복</a></li></ul></td>
</tr>
</table>

---

## 운영 우수성

솔루션에 포괄적인 관찰 가능성을 구축하고 잘 정의된 절차 및 자동화를 통해 관리합니다.

<table>
<tr>
<th colspan="3">운영 우수성 - 패턴 및 안티 패턴</th>
</tr>
<tr>
<td><b>DevOps &amp; 릴리스 관리</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/operational-excellence-devops-patterns">소스 중심 개발, 환경 전략, 릴리즈 관리, CI/CD, 테스트, 포장</a></li></ul></td>
<td><b>자동화 및 효율성</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/operational-excellence-automation-patterns">KPI, 운영 논리, 프로세스 설계, 데이터 무결성, 오류 처리</a></li></ul></td>
<td><b>관찰 가능성</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/operational-excellence-observability-patterns">모니터링, 로깅, 경고, SLI/SLO, 플랫폼 상태</a></li></ul></td>
</tr>
<tr>
<td><b>사고 관리</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/operational-excellence-incident-patterns">검출, 온콜, 에스컬레이션, 사고 후 검토, 실행 문서</a></li></ul></td>
<td></td>
<td></td>
</tr>
</table>

---

## 자원 및 비용 최적화

자원을 효율적으로 사용하고, 대기 시간을 최소화하고, 시스템을 구성 가능한 상태로 유지하고, 시간에 따른 성능을 유지하고, 지출한 값을 전달하는 비즈니스 가치에 맞춥니다.

<table>
<tr>
<th colspan="3">자원 및 비용 최적화 - 패턴 및 안티 패턴</th>
</tr>
<tr>
<td><b>코드 품질 및 유지 보수</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization-code-quality-patterns">표준 대 사용자 지정, 기술 부채, 설계 표준, 문서화, 거버넌스</a></li></ul></td>
<td><b>아키텍처 및 구성 가능성</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization-architecture-patterns">기능 단위, 관심 분리, 국가 관리, API 관리, 메시징</a></li></ul></td>
<td><b>라이센스 최적화</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization-license-patterns">적절한 크기, 추가 기능, 거버넌스, 계약, 멀티 조직 영향</a></li></ul></td>
</tr>
<tr>
<td><b>스토리지 &amp; API</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization-storage-api-patterns">데이터 수명 주기, 파일 저장소, 샌드박스 전략, API 효율성</a></li></ul></td>
<td><b>비용 관리</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization-governance-patterns">모니터링, 예산, FinOps, 구축 대 구매</a></li></ul></td>
<td><b>에이전트 패턴</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization-agentic-patterns">자원 및 비용 효율을 위한 설계 에이전트</a></li></ul></td>
</tr>
</table>

---

## 공정성

AI 기반 결정에 대한 적절한 인적 감독을 통해 솔루션이 액세스 가능하고 차별적이지 않으며 투명한지 확인합니다.

<table>
<tr>
<th colspan="2">공정성 - 패턴 및 안티 패턴</th>
</tr>
<tr>
<td><b>가용성 및 사용자 경험</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/fairness-accessibility-patterns">WCAG 규정 준수, 화면 판독기 지원, 키보드 탐색, 시각적 설계, 접근성 테스트</a></li></ul></td>
<td><b>AI 윤리 및 거버넌스</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/fairness-ai-ethics-patterns">바이아스 감지, 완화, 설명 가능, 인적 감독, 차별 제외, 동의, 규정 준수, 감사 추적</a></li></ul></td>
</tr>
</table>

---

