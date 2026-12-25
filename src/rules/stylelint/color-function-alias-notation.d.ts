import type { LiteralUnion } from '../../utils.js'
import type { RuleConfig } from '../rule-config.js'

export type ColorFunctionAliasNatationOptions = RuleConfig<
  'without-alpha' | 'with-alpha',
  [unfixed: string, fixed: string],
  {
    /**
     * - `'with-alpha-component'`: Reverse the primary option for functions with an alpha component.
     */
    except?: LiteralUnion<'with-alpha-component'>[]
  }
>
