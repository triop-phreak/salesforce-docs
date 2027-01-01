---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 31d2edf6f2805bbd4875235a82adc441a7851016a7624b5ec4ff8e84f34be695
title: 자원 및 비용 최적화 - 패턴
collection: architect
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/architect/next/ko-kr/well-architected/guides/resource-and-cost-optimization-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: afc80885692cd4049ab2b7c74bddadc41d470ab3f307e36ac11a77d2796600f0
products:
  - 잘 설계된 프레임워크
  - Architect Site Content Repo
---
# 자원 및 비용 최적화 - 패턴

리소스 및 비용 최적화 기둥은 효율적인 아키텍처, 코드 품질, 최적의 리소스 활용에 중점을 두고 플랫폼 성능을 극대화하고 지출을 전달되는 비즈니스 가치와 조율하기 위한 거버넌스 및 비용 인지도에 집중합니다. 이러한 패턴은 필의 설계 원리를 구체적이고 검토 가능한 관행으로 전환합니다. 솔루션에서 찾을 항목, 좋은 모양, 저하되는 안티 패턴입니다.

## 설계 원칙

이러한 패턴은 리소스 및 비용 최적화 기둥의 설계 원리를 실행합니다. 각각 뒤에 있는 전체 지침은 [자원 및 비용 최적화 기둥](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization.md)과 함께 읽어보십시오.

- **총 소유 비용 최적화** — 단기 비용 최소화가 아닌 전체 수명 비용에 따른 결정을 평가합니다.
- **비즈니스 가치에 대한 지출 조정** — 모든 투자를 측정 가능한 비즈니스 결과에 연결하여 더 이상 수익이 없는 지출을 파악할 수 있습니다.
- **플랫폼 제한 내 설계** — 총괄자 제한을 초기 설계에서 채택한 아키텍처 제약으로 취급하고 성장 여유가 있습니다.
- **지금 지불한 리소스를 최적화하십시오** — 용량을 더 구입하기 전에 프로비저닝된 자산의 처리량과 효율성을 극대화합니다.
- **실제 사용에 적합한 크기 라이센스 및 소비량** — 각 사용자에게 작업에 필요한 라이센스를 맞추고 계량된 서비스를 효율적으로 호출하도록 자동화를 설계합니다.
- **재무 관리 및 비용 인식 문화 구축** — 배포 후 발견이 아닌 공유 책임으로 설계 결정을 위해 비용과 이점을 분석합니다.
- 지속적인 **최적화 실천** — 폐기물이 점진적으로 축적되고 우선 순위가 변화하므로 지속적으로 지출과 소비를 모니터링합니다.

## 해당 패턴 사용 방법

각 범주는 **모형**(좋은 모양)과 **반모형**(방지할 사항)을 쌍으로 구성하여 구역별로 솔루션 영역을 검토할 수 있습니다. 필요한 최적화 결과부터 시작합니다.

- **효율적인 솔루션 형태를 설계하시겠습니까?** 확장 가능한 아키텍처, 데이터 모델 설계 및 통합 효율성을 위해 **아키텍처를** 사용합니다.
- **코드를 좁히는 거야?** 대량 처리, 총괄자 제한 최적화 및 성능 모범 사례에 **코드 품질**을 사용합니다.
- **라이센스 지출 관리?** 라이센스 최적화, 사용자 할당 및 권리 관리를 위해 **라이센스 관리를** 사용합니다.
- **스토리지 및 API 사용량 감소?** 데이터 아카이빙, 스토리지 효율성 및 API 호출 감소를 위해 **스토리지 및 API 최적화**를 사용합니다.
- **비용 관리 수립?** 비용 추적, 예산 제어, 사용 모니터링, 구축 및 구매 결정을 위해 **거버넌스**를 사용합니다.
- **생산의 운영 에이전트?** 토큰 효율, 모델 선택, 신용 소비, 에이전트 비용 모니터링에 **에이전트 패턴**을 사용합니다.

## 패턴 범주

### [에이전트 패턴](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization-agentic-patterns.md)
토큰 효율, 모델 선택, 에이전트 자원 관리, 크레딧 소비, TCO 모델링, 에이전트 비용 모니터링 등 에이전트 시스템에 대한 자원 및 비용 최적화 패턴

### [아키텍처](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization-architecture-patterns.md)
확장 가능한 아키텍처, 데이터 모델 설계, 통합 효율성, 시스템 최적화에 대한 패턴입니다.

### [코드 품질](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization-code-quality-patterns.md)
효율적인 코드, 대량 처리, 총괄자 제한 최적화, 성능 모범 사례를 위한 패턴

### [라이센스 관리](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization-license-patterns.md)
라이센스 최적화, 사용자 할당, 기능 라이센스, 권리 관리에 대한 패턴입니다.

### [스토리지 및 API 최적화](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization-storage-api-patterns.md)
데이터 보관, 저장소 효율, API 호출 축소, 통합 최적화에 대한 패턴입니다.

### [거버넌스](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization-governance-patterns.md)
비용 추적, 예산 제어, 사용 모니터링, 비용 할당, 구축 및 구매 결정을 위한 패턴

## 관련 자원

- [자원 및 비용 최적화 기둥](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/resource-and-cost-optimization.md) — 이러한 패턴이 구현하는 설계 원리와 아키텍처 지침
- 에이전트용 [자원 및 비용 최적화](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/agentic-enterprise-resource-and-cost-optimization.md) — 에이전트 기반 솔루션 최적화 지침
- [완벽하게 설계된 프레임워크](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/framework.md) — 자원 및 비용 최적화가 다른 기둥과 함께 어울리는 방법
- [Patterns 및 Anti-Patterns](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/patterns-and-anti-patterns.md) — 모든 기둥에 걸친 전체 패턴 라이브러리
