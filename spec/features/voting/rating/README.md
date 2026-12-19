---
format: https://specscore.org/feature-specification
status: Conceptual
---

# Feature: Rating

> [SpecsCore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/sneat-co/issue-number-one/spec/features/voting/rating?op=explore) | [Edit](https://specscore.studio/app/github.com/sneat-co/issue-number-one/spec/features/voting/rating?op=edit) | [Ask question](https://specscore.studio/app/github.com/sneat-co/issue-number-one/spec/features/voting/rating?op=ask) | [Request change](https://specscore.studio/app/github.com/sneat-co/issue-number-one/spec/features/voting/rating?op=request-change) |
**Status:** Conceptual
**Source Ideas:** —

## Summary

Rating covers the visible output of voting: the free creator star on a personal #1, positive budgeted support assigned directly to issues, vote attribution, ranking, and issue-list sort orders. Each issue has one non-negative support score wherever it appears in the hierarchy. The founder-defined MVP has no downvotes; whether negative votes exist later remains open.

## Problem

Raw voting data needs a presentation layer. Users need to distinguish the creator's automatic nomination signal from scarce peer or self-support, know whether attribution is public, and see how candidates are ranked. The same issue may appear in team, department, and company views, but its votes and score do not split by view.

## Behavior

### Creator star and budgeted support

Every current personal #1 has one automatic creator star. Every budgeted support allocation is assigned directly to one issue.

#### REQ: one-creator-star-for-personal-top

A current personal #1 MUST have exactly one automatic creator star. A non-nominated issue MUST NOT have a creator star.

#### REQ: creator-star-free

The creator star MUST NOT reduce the creator's configured support-vote budget.

#### REQ: score-formula

An issue's support score MUST equal its creator star, if any, plus all budgeted support-vote units currently assigned to that issue.

#### REQ: one-global-issue-score

The same issue MUST expose the same support score in every team, project, department, company, or other ranking view in which it appears.

#### REQ: ranking-view-does-not-own-vote

The view or hierarchy level from which a voter assigns support MAY be retained as interaction metadata, but MUST NOT own, duplicate, or create a separate score for that vote.

#### REQ: multiple-units-from-one-voter-count

A voter's multiple budgeted units on one issue MUST all count toward that issue's support score.

### Support-only ranking

The MVP ranking mechanism counts positive support units only. It has no negative, downvote, or opposition action.

#### REQ: mvp-has-no-negative-votes

The MVP MUST NOT allow any voter action to subtract support units from an issue's score.

#### REQ: support-score-nonnegative

An issue's support score MUST be a non-negative integer.

### Public vs anonymous vote display

By default, eligible viewers can see which member assigned each support vote. An organization may hide voter identities without hiding or changing the aggregate support score.

#### REQ: support-public-by-default

Support allocations MUST show the voter's identity to eligible viewers by default. The identity MUST remain visible unless the organization enables hidden voter attribution.

#### REQ: vote-visibility-configurable

Teams and orgs MUST be able to hide individual support attribution.

#### REQ: hidden-attribution-retains-visible-total

When individual voter attribution is hidden, every viewer permitted to see the issue or ranking MUST still see its aggregate support score. Hiding attribution MUST NOT change the score.

### Sort orders

Issue lists support three sort orders:

| Order | Description |
|-------|-------------|
| `score` | Issue support score, highest first |
| `created` | Creation timestamp, newest first |
| `activity` | Last-activity timestamp, most recent first |

#### REQ: supported-sort-orders

Issue list views MUST support sorting by `score`, `created`, and `activity`.

### Oldest issue wins an equal-score tie

When two eligible issues have the same support score, the issue that has remained unresolved for longer ranks higher. This prevents a newer issue with equal support from silently displacing an older unresolved problem.

#### REQ: older-issue-wins-support-tie

When eligible issues have equal support scores, the issue with the earliest original creation timestamp MUST rank higher.

#### REQ: exact-tie-order-stable

If eligible issues have both equal support scores and equal creation timestamps, the ranking MUST use a stable deterministic final key so the selected #1 does not oscillate.

## Interaction with Other Features

| Feature | Interaction |
|---------|-------------|
| [voting](../README.md) | Rating is the visible layer over the voting mechanism |
| [issue/visibility](../../issue/visibility/README.md) | The issue score determines order within each eligible candidate set and therefore each #1 |
| [permissions](../../permissions/README.md) | Controls who may see vote attribution |

## Dependencies

- voting
- issue
- permissions

## Acceptance Criteria

Not defined yet.

## Open Questions

- Are negative/downvotes intentionally excluded from the product, or only from the MVP?
- Acceptance criteria not yet defined for this feature.

---
*This document follows the https://specscore.org/feature-specification*
