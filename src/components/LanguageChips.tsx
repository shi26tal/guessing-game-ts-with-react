import { clsx } from "clsx"
import type { JSX } from "react"
import type { lang } from "../languages"

type LanguageChipsProps = {
    languages: lang[]
    wrongGuessCount: number
}

type stylesProps = Omit<lang, 'name'>

export default function LanguageChips({ languages , wrongGuessCount}: LanguageChipsProps): JSX.Element {



    const languageElements: JSX.Element[] = languages.map((lang: lang, index:number):JSX.Element => {

        //return is jsx.element and map returns the an array containing the value of each loop
        
        const isLanguageLost: boolean = index < wrongGuessCount
        const styles: stylesProps= {
            backgroundColor: lang.backgroundColor,
            color: lang.color
        }
        const className: string = clsx("chip", isLanguageLost && "lost")
        return (
            <span
                className={className}
                style={styles}
                key={lang.name}
            >
        {lang.name}
      </span>
        )
    })

    return <section className="language-chips">{languageElements}</section>
}