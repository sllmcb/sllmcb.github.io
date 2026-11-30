/* =====================================================================
   MÉTHODE · REPÈRES · AUTEURS · PROGRAMME
   ===================================================================== */

window.PHILO = window.PHILO || {};

/* ───────────── MÉTHODE (même format qu'un chapitre) ───────────── */
PHILO.methode = {
  id: `methode`,
  label: `Méthode`,
  num: `✦`,
  titre: `La <em>méthode</em> du bac`,
  court: `Méthode`,
  sousTitre: `La dissertation et l’explication de texte, étape par étape : ce qu’il faut faire, combien de temps, et les pièges à éviter.`,
  couleur: [`#141310`, `#EEEAE0`],
  essentiel: [
    `<b>Dissertation</b> : 8 étapes. Au brouillon (1 h 30) : analyser le sujet, chercher les idées, formuler le problème, construire le plan. Sur la copie (2 h 30) : introduction, développement, conclusion, relecture.`,
    `Le <b>problème</b> n’est pas la question : c’est le <b>paradoxe</b> entre deux réponses évidentes et contradictoires. « D’un côté… mais de l’autre… » ou <b>Si… alors… Or… Donc…</b>`,
    `Chaque sous-partie suit <b>ADREC</b> : Argument, Développement, Référence, Exemple, Conclusion. La 3ᵉ partie résout la contradiction : on redéfinit un terme, on remet en cause le présupposé, ou on répond aux objections.`,
    `<b>Explication de texte</b> : 7 étapes. Repérer la structure, analyser phrase par phrase, puis introduction (thème, problème, thèse, enjeux, plan), explication <b>linéaire</b> sans paraphrase, conclusion.`
  ],
  sections: [

    /* ───────── LA DISSERTATION ───────── */
    {
      id: `dissertation`,
      partie: `La dissertation`,
      titre: `Qu’est-ce qu’une dissertation ?`,
      resume: `Une question qui cache un problème : plusieurs réponses justifiées mais incompatibles.`,
      blocs: [
        { cards: [
          { k: `Question sans problème`, v: `Une seule réponse valide, qu’on trouve avec des connaissances précises. Ce n’est pas un sujet de philosophie.` },
          { k: `Question qui renferme un problème`, v: `Plusieurs réponses possibles, toutes <b>justifiées</b> au premier abord, mais <b>pas compatibles</b>. C’est un problème philosophique.` }
        ]},
        { p: `La dissertation consiste à <b>progresser</b> dans la résolution de ce problème, avec une argumentation construite à partir d’une réflexion personnelle. On défend une réponse <b>tranchée</b>, mais on examine honnêtement les thèses adverses, et des <b>transitions</b> expliquent leurs limites et pourquoi il faut passer à une autre thèse.` },
        { cards: [
          { k: `L’introduction`, v: `Clarifie le problème posé par le sujet.` },
          { k: `Le développement`, v: `Plusieurs parties qui discutent différentes réponses dans une progression logique. Chaque paragraphe défend sa thèse avec arguments, références et exemples précis.` },
          { k: `La conclusion`, v: `Répond à la question de départ après un court bilan du chemin parcouru.` }
        ]}
      ]
    },
    {
      id: `etapes-dissertation`,
      partie: `La dissertation`,
      titre: `Les 8 étapes de la dissertation`,
      resume: `1 h 30 au brouillon, 2 h 30 sur la copie.`,
      blocs: [
        { h: `Au brouillon · 1 h 30` },
        { ol: [
          `<b>Analyser le sujet</b> (15 min) : le présupposé, la définition de chaque terme, le lien avec le programme, la reformulation.`,
          `<b>Rechercher des idées</b> (3 × 15 min) : des arguments, des exemples, des références philosophiques.`,
          `<b>Formuler le problème et identifier les enjeux</b> (10 min) : plusieurs réponses contradictoires, leurs conséquences dans d’autres domaines.`,
          `<b>Construire le plan</b> (20 min) : regrouper ce qui défend une même réponse, hiérarchiser en trois parties différentes et progressives.`
        ]},
        { h: `Sur la copie · 2 h 30` },
        { ol: [
          `<b>Rédiger l’introduction</b> (20 min) : annoncer le sujet, analyser un exemple problématique, analyser les termes clés, formuler le problème, annoncer le plan.`,
          `<b>Rédiger le développement</b> (1 h 40) : introduire chaque partie, rédiger les sous-parties en <b>ADREC</b>, faire une transition.`,
          `<b>Rédiger la conclusion</b> (15 min) : récapituler la progression, répondre au sujet, souligner les enjeux.`,
          `<b>Se relire</b> : corriger, vérifier que les termes du sujet reviennent dans chaque sous-partie.`
        ]}
      ]
    },
    {
      id: `analyser-sujet`,
      partie: `La dissertation`,
      titre: `Étape 1 · Analyser le sujet`,
      resume: `Dégager le sens global du sujet avant de chercher la moindre idée. 15 minutes.`,
      blocs: [
        { steps: [
          [`1`, `Analyser le présupposé`, `Le présupposé est l’implicite contenu dans la formulation. Attention aux adverbes (<i>toujours</i>, <i>nécessairement</i>…), aux formules restrictives (<i>ne… que</i>, <i>seulement</i>…) et aux alternatives (<i>… ou …</i>).`, `Qu’est-ce que le sujet tient pour acquis ?`],
          [`2`, `Définir les termes et les confronter`, `Chercher les synonymes, les antonymes, les sens distincts, les expressions courantes, les domaines où le mot s’emploie, les distinctions vues en cours (les repères).`, `Que veut dire chaque mot ?`],
          [`3`, `Lire le sujet à partir du programme`, `Quelles notions du programme sont concernées ? À quelles perspectives le sujet se rattache-t-il ?`, `De quoi parle vraiment le sujet ?`],
          [`4`, `Reformuler le sujet`, `Relire le sujet en entier, garder les sens pertinents et écarter ceux qui ne correspondent pas exactement, puis reformuler.`, `Comment le dire autrement ?`]
        ]},
        { h: `Les formulations types de sujets` },
        { table: {
          head: [`Formulation`, `Ce qu’elle interroge`],
          rows: [
            [`Y a-t-il… ? / Il y a…`, `L’<b>existence</b>, de fait ou de droit. Réfléchir à ce qui existe, mais aussi à ce qui est possible.`],
            [`… est-il / elle… ?`, `L’<b>essence</b> : questionner une définition, montrer en quoi elle convient, ses limites et les autres définitions possibles.`],
            [`… est-ce… ?`, `Un rapport d’<b>identité</b> (A = B), une relation d’<b>équivalence</b>, ou un rapport de <b>cause à conséquence</b>.`],
            [`Peut-on… ?`, `La <b>possibilité</b> (non-contradiction), la <b>capacité</b> de quelqu’un, la <b>légitimité</b> et la permission.`],
            [`… permet-il / elle de… ?`, `Les <b>pouvoirs</b> et les <b>limites</b>.`],
            [`Suffit-il… ?`, `Les conditions de possibilité. <b>Condition nécessaire</b> : sans elle la chose ne saurait être. <b>Condition suffisante</b> : il suffit de la poser pour que la chose soit pleinement.`],
            [`Faut-il… pour… ?`, `X est-il une condition nécessaire de Y ? Le moyen le plus efficace ? Le plus acceptable moralement ?`],
            [`Faut-il… ?`, `L’<b>obligation</b>.`],
            [`… doit-il / elle… ?`, `L’<b>obligation</b> et la <b>nécessité</b>.`],
            [`Pourquoi… ?`, `L’<b>objectif</b> (dans quel but ?), la <b>cause</b> (d’où cela vient-il ?), la <b>raison</b> (au nom de quoi ?), le <b>sens</b> (à quoi bon ?).`]
          ]
        }}
      ]
    },
    {
      id: `idees`,
      partie: `La dissertation`,
      titre: `Étape 2 · Rechercher arguments, exemples et références`,
      resume: `Trois recherches de 15 minutes chacune, au brouillon.`,
      blocs: [
        { h: `Les arguments` },
        { def: `Argument`, d: `Une <b>idée générale</b> qui vient justifier une autre idée. La même idée peut être un argument si elle en justifie une autre, ou une thèse si elle est elle-même justifiée.` },
        { table: {
          head: [`Pour trouver des arguments`, `Consigne`],
          rows: [
            [`Analysez l’idée que vous défendez`, `Cherchez ses causes et ses présupposés.`],
            [`Utilisez votre cours`, `Reprenez l’argument d’un auteur étudié.`],
            [`Utilisez vos connaissances`, `Analysez un proverbe ou une expression courante.`],
            [`Utilisez le vocabulaire`, `Redéfinissez deux termes qui paraissent contraires pour montrer qu’ils ne s’opposent pas forcément.`],
            [`Appuyez-vous sur les concepts`, `Définissez un concept.`],
            [`Utilisez les arguments types`, `Absurde, induction, déduction, alternative, analogie.`]
          ]
        }},
        { h: `Les exemples` },
        { def: `Exemple`, d: `Un <b>cas particulier</b> qui développe un argument : il illustre l’idée abstraite pour la rendre plus claire et plus convaincante. À formuler de la façon la plus précise possible.` },
        { ul: [
          `<b>Sources</b> : le cinéma, la littérature, l’histoire, l’actualité, les sciences sociales, les sciences.`,
          `<b>Utilisez les perspectives du programme</b> : repérez les domaines concernés par le sujet (politique et juridique, moral, social…) et cherchez un exemple par domaine.`,
          `<b>Culture générale</b> d’abord, en privilégiant les exemples originaux. La culture personnelle marche aussi, à condition de l’expliquer clairement.`
        ]},
        { h: `Les références philosophiques` },
        { def: `Référence philosophique`, d: `Une citation ou une reformulation de l’idée ou d’un concept d’un auteur. Pas besoin de citer mot pour mot, mais il faut <b>préciser son nom</b> (et l’œuvre). Le plus important : <b>expliquer l’idée</b> de l’auteur pour qu’elle appuie votre argumentation.` },
        { ul: [
          `Elles montrent les connaissances acquises en cours et aident à trouver des arguments en suivant le raisonnement d’un auteur.`,
          `Un même auteur peut servir dans plusieurs parties si on en tire plusieurs arguments différents.`,
          `Vérifiez qu’elles sont pertinentes pour le sujet, pour ne pas tomber dans le hors-sujet.`
        ]},
        { key: `<b>Pièges</b> : confondre l’argument et l’exemple ; faire une faute logique ; faire une liste d’exemples ; utiliser un exemple sans l’analyser ; donner un exemple qui n’illustre aucun argument ; défendre une idée seulement par la célébrité de l’auteur ; réciter son cours sans lien avec le sujet ; commencer une sous-partie par la référence.` }
      ]
    },
    {
      id: `probleme`,
      partie: `La dissertation`,
      titre: `Étape 3 · Formuler le problème et les enjeux`,
      resume: `Le problème n’est pas la question du sujet : c’est un paradoxe. 10 minutes.`,
      blocs: [
        { p: `La question du sujet appelle <b>deux réponses évidentes et contradictoires</b> que l’on rencontre dans la réalité : ce paradoxe constitue le problème. Il faut montrer qu’il est difficile de répondre, car toutes les réponses envisagées sont paradoxales.` },
        { ol: [
          `<b>Identifier plusieurs réponses contradictoires</b> : dans les concepts trouvés en analysant le sujet, ou dans les arguments du brouillon.`,
          `<b>Formuler le problème</b> en une ou deux phrases, et garder la formulation la plus intéressante.`
        ]},
        { formula: [
          [`D’un côté`, `il est vrai que…`],
          [`mais de l’autre`, `il est aussi évident que…`]
        ]},
        { def: `Enjeu`, d: `Les <b>conséquences</b> qu’ont les réponses au sujet dans d’<b>autres domaines</b> que ceux posés par le sujet. Aidez-vous des perspectives du programme : l’existence humaine et la culture, la morale et la politique, la connaissance. Choisissez-en une ou deux.` },
        { key: `<b>Pièges</b> : formuler un problème sans contradiction ; recopier le sujet au lieu de formuler un problème ; confondre un enjeu avec une réponse au sujet.` }
      ]
    },
    {
      id: `problematiser`,
      partie: `La dissertation`,
      titre: `La formule magique de problématisation`,
      resume: `Si [thèse évidente], alors [conséquence]. Or [limite]. Donc [problème].`,
      blocs: [
        { formula: [
          [`Si`, `[thèse évidente, première]`],
          [`alors`, `[conséquence logique]`],
          [`Or`, `[limite, contradiction, aporie]`],
          [`Donc`, `[le problème central à résoudre]`]
        ]},
        { h: `Exemple : « Peut-on se connaître soi-même ? »` },
        { formula: [
          [`Si`, `la conscience semble nous accorder une proximité immédiate avec nous-mêmes,`],
          [`alors`, `notre intériorité devrait être parfaitement transparente et accessible.`],
          [`Or`, `nous sommes sans cesse confrontés à nos aveuglements, nos contradictions et à la méconnaissance de nos mobiles réels.`],
          [`Donc`, `la connaissance de soi est-elle une évidence accessible, ou une conquête problématique qui passe par autrui et par le monde ?`]
        ]}
      ]
    },
    {
      id: `tableau`,
      partie: `La dissertation`,
      titre: `Le tableau argumentatif au brouillon`,
      resume: `Avant de rédiger, on organise la confrontation des thèses. Exemple : « Peut-on se connaître soi-même ? »`,
      blocs: [
        { table: {
          head: [`Thèse (oui)`, `Antithèse (non)`, `Auteurs`, `Analyse`],
          rows: [
            [`Accès intérieur immédiat et privilégié, inaccessible aux témoins extérieurs.`, `Connaître suppose une distance sujet / objet : on ne peut être juge et partie.`, `Descartes / Comte`, `Le cogito pose la certitude de la pensée ; Comte montre l’impossibilité de l’introspection.`],
            [`Réflexivité : l’esprit peut penser ses propres représentations.`, `Opacité psychique : passions incontrôlées, troubles, rêves énigmatiques.`, `Leibniz`, `Les petites perceptions : des perceptions sans conscience.`],
            [`« Connais-toi toi-même » : un impératif de sagesse.`, `La médiation d’autrui est indispensable : le regard de l’autre révèle ce qui m’échappe.`, `Hegel`, `La conscience de soi passe par l’extériorisation et la reconnaissance.`],
            [`La mémoire assure la permanence de l’identité.`, `Pas de noyau fixe : le moi n’est qu’un flux d’impressions.`, `Hume`, `Réfutation du moi substantiel.`],
            [`Synthèse : une conquête progressive de lucidité.`, `« Le moi n’est pas maître dans sa propre maison. »`, `Freud`, `La vie psychique excède la conscience.`]
          ]
        }}
      ]
    },
    {
      id: `plan`,
      partie: `La dissertation`,
      titre: `Étape 4 · Construire le plan`,
      resume: `Au moins deux parties qui s’opposent, idéalement trois avec une réponse finale. 20 minutes.`,
      blocs: [
        { p: `Le plan se construit au brouillon, après l’analyse du sujet et la recherche d’arguments : d’abord de façon <b>schématique</b>, puis <b>détaillée</b>, avant de rédiger.` },
        { h: `Les deux premières parties` },
        { ul: [
          `Une partie = une <b>réponse argumentée</b> au sujet, en au moins deux sous-parties (idéalement trois).`,
          `Regroupez les arguments, exemples et références qui défendent la <b>même réponse</b>.`,
          `Hiérarchisez : de la réponse <b>la plus évidente</b> vers la réponse la plus originale et personnelle.`,
          `Formulez l’idée générale de chaque partie par une <b>phrase complexe</b>, pas par un seul mot.`
        ]},
        { h: `La troisième partie : résoudre la contradiction` },
        { cards: [
          { k: `Redéfinir`, v: `Redéfinir un ou plusieurs termes du sujet.` },
          { k: `Remettre en cause`, v: `Remettre en cause le présupposé du sujet.` },
          { k: `Répondre`, v: `Répondre aux objections formulées en deuxième partie.` }
        ]},
        { h: `Éviter le plan oui / non` },
        { p: `Le plan oui / non fait défendre un point de vue puis le contredire totalement. Et il y a plusieurs « oui » et plusieurs « non » selon le sens des termes. La dissertation doit montrer les contradictions, mais <b>répondre</b> de façon précise, cohérente et logique : d’où la troisième partie.` },
        { ol: [
          `Au brouillon, listez les arguments pour le « oui » et pour le « non ».`,
          `Formulez une phrase précise qui répond « oui », puis une qui répond « non ».`,
          `Montrez que ces réponses peuvent être <b>compatibles, et à quelles conditions</b> : c’est votre troisième partie.`
        ]},
        { h: `Les plans types` },
        { table: {
          head: [`Type de sujet`, `Plan possible`],
          rows: [
            [`Question fermée (on peut répondre par oui ou non)`, `I. <b>En effet…</b> la réponse la plus commune.<br>II. <b>Mais…</b> on critique cette réponse.<br>III. <b>Donc…</b> on propose une nouvelle solution.`],
            [`Question fermée (variante)`, `I. <b>En effet…</b> la réponse la plus commune.<br>II. <b>Mais…</b> on émet des objections.<br>III. <b>Cependant…</b> on répond à ces objections.`],
            [`Suffit-il de X pour Y ?`, `I. X est une <b>condition nécessaire</b>.<br>II. <b>Mais</b> X n’est pas suffisante.<br>III. <b>Donc</b> il faut une autre condition.`],
            [`Peut-on… ? (au sens du droit)`, `I. Il est <b>illégal</b> de…<br>II. <b>Mais</b> il est <b>possible</b> de…<br>III. <b>Donc</b> il est <b>légitime</b> de…`],
            [`Peut-on… ? (hors du droit)`, `I. Il est <b>possible</b> de…<br>II. <b>Mais</b> nous sommes <b>incapables</b>…<br>III. <b>Donc</b> on peut, <b>à certaines conditions</b>…`],
            [`Sujet avec un fort présupposé`, `I. <b>Certes…</b> on défend le présupposé.<br>II. <b>Mais…</b> on le critique.<br>III. <b>Il n’en demeure pas moins que…</b> on remet en question le présupposé.`]
          ]
        }}
      ]
    },
    {
      id: `introduction`,
      partie: `La dissertation`,
      titre: `Étape 5 · Rédiger l’introduction`,
      resume: `Montrer pourquoi on se pose la question, puis annoncer comment on va y répondre. 20 minutes.`,
      blocs: [
        { steps: [
          [`1`, `Annoncer le sujet`, `Recopiez le sujet.`, ``],
          [`2`, `Analyser un exemple problématique`, `Une situation concrète, réelle ou fictive, dans laquelle la question se pose. Montrez qu’on peut y répondre de deux façons opposées, et analysez-la tout de suite en fonction du sujet.`, ``],
          [`3`, `Analyser les termes clés`, `Expliquez le sens de chaque terme du sujet et montrez qu’ils peuvent entrer en contradiction. Énoncez le présupposé du sujet, même si vous le remettez en cause en dernière partie.`, ``],
          [`4`, `Formuler le problème`, `Le problème est un paradoxe : deux réponses qui semblent acceptables mais sont contradictoires.`, `D’un côté… mais de l’autre…`],
          [`5`, `Annoncer le plan`, `Plusieurs parties distinctes qui répondent au sujet.`, `Dans une première partie… Dans une deuxième partie… Enfin…`]
        ]},
        { key: `<b>Pièges</b> : « De tous temps, les hommes… » (impossible à vérifier) ; « À l’époque, on pensait que… » (précisez quelle époque) ; « Aujourd’hui, dans la société actuelle… » (formules générales non fondées sur des études précises).` }
      ]
    },
    {
      id: `adrec`,
      partie: `La dissertation`,
      titre: `Étape 6 · Rédiger le développement : ADREC`,
      resume: `Chaque partie commence par son idée générale ; chaque sous-partie se rédige en 5 temps. 1 h 40.`,
      blocs: [
        { h: `La présentation` },
        { ul: [
          `Chaque partie commence par un <b>alinéa</b> ; sautez deux lignes entre les parties.`,
          `Chaque sous-partie fait au moins <b>une dizaine de lignes</b> et commence par un alinéa.`,
          `La transition, à la fin de la partie, est signalée par un alinéa.`,
          `Chaque partie commence par l’<b>idée générale défendue</b>, en une phrase claire.`
        ]},
        { h: `La méthode ADREC` },
        { steps: [
          [`A`, `Argument`, `Annoncez l’argument qui guide la sous-partie. Inspirez-vous des arguments types (le raisonnement par l’absurde marche bien : si… or… donc…).`, `Pourquoi ?`],
          [`D`, `Développement`, `Expliquez l’argument pour qu’il soit clair, explicite et convaincant.`, `C’est-à-dire ?`],
          [`R`, `Référence`, `Convoquez un philosophe nommé précisément et restituez son raisonnement de façon synthétique, en le ramenant au sujet.`, `Qui nous aide à penser cela ?`],
          [`E`, `Exemple`, `Analysez un cas particulier qui illustre l’argument et le rend convaincant, à la lumière du concept.`, `Comment ?`],
          [`C`, `Conclusion`, `Énoncez les conséquences de l’argument pour votre réponse au sujet.`, `En quoi cela répond-il au sujet ?`]
        ]},
        { key: `L’argument répond à « <b>Pourquoi ?</b> », la conclusion à « <b>En quoi cela répond au sujet ?</b> ». Sans ces deux phrases, le paragraphe n’avance pas.` },
        { h: `La transition` },
        { p: `Chaque partie se termine par une transition : un <b>bilan</b> et une <b>objection</b> à l’idée générale défendue. Elle justifie le passage à la partie suivante. Elle peut proposer une nouvelle définition des termes du sujet ou soulever un cas problématique.` },
        { formula: [
          [`Synthèse`, `Arrivé à ce stade du raisonnement, le problème semble réglé : …`],
          [`Opposition`, `Mais ne peut-on pas penser également que… ?`]
        ]},
        { h: `Conseils` },
        { ul: [
          `Une citation exacte est possible si elle est <b>courte</b> et <b>expliquée</b> ensuite.`,
          `Appuyez-vous sur la définition de concepts qui ne sont pas explicitement dans le sujet, ou sur une définition donnée en introduction.`,
          `Les connaissances d’autres notions du programme peuvent être mobilisées.`,
          `Un argument peut reposer sur une condition : à quelle condition… ?`,
          `On peut faire référence à un courant philosophique (le stoïcisme…) si l’idée défendue y correspond.`
        ]},
        { key: `<b>Pièges</b> : un exemple ou une référence sans lien avec le sujet ; donner son opinion personnelle (« à mon avis », « je pense » : l’argument doit valoir pour tous) ; attribuer une thèse à « les philosophes » ; commencer toutes les sous-parties par la référence ; citer un philosophe dans la transition (argument d’autorité).` }
      ]
    },
    {
      id: `conclusion`,
      partie: `La dissertation`,
      titre: `Étape 7 · Rédiger la conclusion`,
      resume: `Elle fait écho à l’introduction en répondant au sujet. Une dizaine de lignes, 15 minutes.`,
      blocs: [
        { steps: [
          [`1`, `Reformuler le problème`, `Reprenez la formulation du problème donnée en introduction.`, `Nous étions partis du problème selon lequel d’un côté… mais de l’autre…`],
          [`2`, `Récapituler la progression`, `Le déroulé du plan en une phrase.`, `Nous avons montré que certes…, mais…`],
          [`3`, `Formuler une réponse finale`, `Une réponse précise au sujet.`, `Donc on peut conclure que…`],
          [`4`, `Souligner les enjeux`, `Appuyez-vous sur une perspective du programme qui n’est pas la plus présente dans le sujet.`, `Cette réponse a des enjeux culturels / moraux / politiques / épistémologiques : …`]
        ]},
        { key: `<b>Pièges</b> : « ça dépend des cas », « chacun pense ce qu’il veut », « ce sujet est très vaste » : la conclusion doit répondre précisément ; faire une ouverture vers un autre sujet ; citer un auteur dans la conclusion.` },
        { h: `Étape 8 · Se relire` },
        { p: `Corrigez la rédaction et vérifiez que les <b>termes du sujet</b> reviennent dans chaque sous-partie.` }
      ]
    },
    {
      id: `flash`,
      partie: `La dissertation`,
      titre: `Entraînement flash : « Avons-nous le devoir d’être heureux ? »`,
      resume: `Repérer les présupposés et les enjeux avant de problématiser.`,
      blocs: [
        { cards: [
          { k: `Présupposés`, v: `Le bonheur relèverait d’une <b>obligation morale</b> (et pas d’un simple désir naturel), et il serait accessible par un effort de la volonté.` },
          { k: `Enjeux`, v: `La frontière entre le <b>devoir</b> (désintéressé, universel) et le <b>désir</b> de bonheur (particulier). Risque d’une injonction sociale culpabilisante dans une culture de la performance.` }
        ]},
        { key: `<b>Problématique :</b> si le bonheur est la fin que tout homme poursuit naturellement (Aristote), comment pourrait-il être prescrit comme une dette morale (Kant), sans devenir un fardeau tyrannique face aux contingences tragiques de l’existence ?` }
      ]
    },

    /* ───────── L'EXPLICATION DE TEXTE ───────── */
    {
      id: `explication`,
      partie: `L’explication de texte`,
      titre: `Qu’est-ce que l’explication de texte ?`,
      resume: `Expliquer un texte de 15 à 20 lignes : dégager son sens et en rendre raison.`,
      blocs: [
        { p: `C’est le troisième sujet du bac : un texte de quinze à vingt lignes, tiré d’une œuvre d’un auteur du programme. Contrairement à la dissertation, le texte vous propose des idées à <b>comprendre</b>, <b>questionner</b> et <b>prolonger</b>. On vous donne le nom de l’auteur, le titre de l’œuvre et sa date.` },
        { q: `La connaissance de la doctrine de l’auteur n’est pas requise. Il faut et il suffit que l’explication rende compte, par la compréhension précise du texte, du problème dont il est question.`, src: `La consigne du bac` },
        { p: `Un texte philosophique répond à un <b>problème</b> en proposant une <b>thèse</b> qu’il défend par une <b>argumentation</b>. Votre travail : formuler le problème, identifier la thèse, analyser et justifier l’argumentation, c’est-à-dire expliquer <b>pourquoi</b> et <b>comment</b> l’auteur affirme ce qu’il affirme. Ensuite, les objections sont bienvenues si elles sont pertinentes et justifiées.` },
        { cards: [
          { k: `L’introduction`, v: `Le thème, le problème, la thèse et la structure du texte.` },
          { k: `Le développement`, v: `Une explication <b>linéaire</b> : les parties suivent les étapes du texte, phrase par phrase. Tout expliquer, citer de courts passages analysés en détail, montrer le lien logique entre les étapes.` },
          { k: `La conclusion`, v: `Récapituler la progression, reformuler la thèse, montrer l’intérêt philosophique du texte et ses limites.` }
        ]}
      ]
    },
    {
      id: `etapes-explication`,
      partie: `L’explication de texte`,
      titre: `Les 7 étapes de l’explication de texte`,
      resume: `1 h 55 au brouillon, 2 h 05 sur la copie.`,
      blocs: [
        { h: `Au brouillon · 1 h 55` },
        { ol: [
          `<b>Identifier la structure du texte</b> (20 min) : lire sans notes, repérer les concepts et les connecteurs logiques, souligner les exemples, identifier les étapes et leur fonction.`,
          `<b>Analyser le texte pas à pas</b> (1 h) : reformuler les phrases, déterminer leur fonction, analyser les concepts, expliquer, illustrer, objecter.`,
          `<b>Préparer l’introduction</b> (20 min) : thème, problème, thèse, enjeux, structure.`,
          `<b>Rédiger l’introduction</b> (15 min).`
        ]},
        { h: `Sur la copie · 2 h 05` },
        { ol: [
          `<b>Rédiger les parties</b> (1 h 40) : introduire chaque partie par son idée générale, expliquer chaque étape, conclure en résumant son intérêt et faire une transition.`,
          `<b>Rédiger la conclusion</b> (10 min) : récapituler, rappeler la thèse, montrer l’intérêt philosophique.`,
          `<b>Se relire</b> : corriger, vérifier que l’explication suit le texte, souligner les titres d’œuvres.`
        ]}
      ]
    },
    {
      id: `structure`,
      partie: `L’explication de texte`,
      titre: `Étape 1 · Identifier la structure du texte`,
      resume: `Un premier repérage pour comprendre l’essentiel et dégager les étapes de l’argumentation. 20 minutes.`,
      blocs: [
        { steps: [
          [`1`, `Lire le texte`, `Au moins trois fois. N’écrivez rien à ce stade, ni sur le texte ni au brouillon.`, ``],
          [`2`, `Repérer les concepts`, `Entourez les mots clés. Un concept est un terme général qui regroupe des cas particuliers (la justice, la propriété, l’expérience…). Au crayon, pour affiner ensuite.`, ``],
          [`3`, `Repérer les connecteurs`, `Encadrez les connecteurs logiques (<i>mais, donc, par exemple, or, c’est pourquoi, en effet</i>…) et chronologiques (<i>maintenant, ensuite, puis</i>…).`, ``],
          [`4`, `Souligner les exemples`, `Les cas particuliers que l’auteur mentionne pour illustrer son propos.`, ``],
          [`5`, `Identifier les étapes`, `Un connecteur marque-t-il la fin d’une étape ? Une autre idée commence-t-elle après lui ? Numérotez les lignes, une feuille de brouillon par étape, une barre à la fin de chaque étape.`, ``],
          [`6`, `Déterminer la fonction de chaque étape`, `L’auteur expose-t-il ses idées ou celles qu’il critique ? Formule-t-il une thèse, un argument, un exemple ? Soulève-t-il un problème ? Répond-il à une objection ?`, ``]
        ]},
        { key: `<b>Piège</b> : ne vous arrêtez pas sur les mots que vous ne comprenez pas ; essayez de comprendre le thème global du texte.` }
      ]
    },
    {
      id: `pas-a-pas`,
      partie: `L’explication de texte`,
      titre: `Étape 2 · Analyser le texte pas à pas`,
      resume: `Pour chaque phrase, les six mêmes opérations. 1 heure.`,
      blocs: [
        { steps: [
          [`1`, `Reformuler chaque phrase`, `Avec vos propres mots, pour en comprendre le sens et vérifier que vous collez au texte sans y projeter des idées que l’auteur n’affirme pas. Ne laissez de côté aucune phrase difficile.`, ``],
          [`2`, `Déterminer sa fonction`, `Un exemple, un argument, une définition, une objection, la thèse ? Une idée critiquée ? Une réponse à une objection ? Si c’est un argument, identifiez le type de raisonnement.`, ``],
          [`3`, `Analyser les concepts`, `L’auteur reprend-il un concept existant ou en invente-t-il un ? Définissez-le avec vos mots, en montrant son originalité et son importance dans le texte. Un mot peut avoir plusieurs sens : tenez compte du texte et du contexte.`, ``],
          [`4`, `Expliquer ce que dit l’auteur`, `Montrez que c’est justifié : trouvez des arguments qui lui donnent raison, même s’ils ne sont pas dans le texte (votre cours, d’autres auteurs).`, ``],
          [`5`, `Illustrer`, `Un exemple qui montre que son idée s’applique à des cas particuliers : un fait historique, une situation quotidienne, une œuvre d’art.`, ``],
          [`6`, `Faire une objection`, `Les idées d’un autre auteur sur le même problème, ou une question qui conduit à une critique de la thèse ou d’un argument. Restez modeste : l’extrait vient d’une œuvre plus longue.`, ``]
        ]},
        { h: `Aborder les difficultés du texte` },
        { cards: [
          { k: `Un mot difficile`, v: `Déduisez son sens du reste du texte, de l’étymologie ou de la famille de mots.` },
          { k: `Une phrase obscure`, v: `Cherchez la proposition principale, et à quoi renvoient les termes (<i>celui-ci, elle, ce dernier, le premier</i>…).` },
          { k: `Un passage qui résiste`, v: `Notez au brouillon pourquoi : c’est en l’expliquant à vous-même que vous pourrez l’expliquer au correcteur. Si votre interprétation reste une hypothèse, dites-le explicitement.` }
        ]},
        { key: `<b>Pièges</b> : la <b>paraphrase</b> (en rester à la reformulation, répéter le texte autrement) ; le <b>contresens</b> (attribuer à l’auteur l’idée contraire) ; survoler le texte ou s’en servir de prétexte pour parler d’autre chose ; critiquer l’auteur sans avoir d’abord essayé de le justifier.` }
      ]
    },
    {
      id: `preparer-intro`,
      partie: `L’explication de texte`,
      titre: `Étape 3 · Préparer l’introduction`,
      resume: `Après l’analyse détaillée, un travail de synthèse au brouillon. 20 minutes.`,
      blocs: [
        { steps: [
          [`1`, `Le thème`, `Ce sur quoi porte l’ensemble du texte, en un ou plusieurs mots (« le libre arbitre », « le rapport entre le devoir et la vérité »). Pas seulement une notion du programme : précisez le lien entre les notions. Aidez-vous du champ lexical et des mots qui reviennent.`, ``],
          [`2`, `Le problème`, `La question à laquelle répond l’ensemble du texte. Souvent implicite : à vous de la formuler en synthétisant le texte. Vérifiez qu’elle a plusieurs réponses possibles, sinon ce n’est pas un problème.`, ``],
          [`3`, `La thèse`, `L’idée principale, la réponse de l’auteur au problème. Distinguez-la des idées qui la soutiennent. Elle doit tenir compte de <b>tout</b> le texte.`, ``],
          [`4`, `Les enjeux`, `Les implications de la thèse dans un autre domaine que le thème, vues sous l’angle des perspectives du programme (existence humaine et culture, morale et politique, connaissance).`, ``],
          [`5`, `La structure`, `Les étapes de l’argumentation (de deux à cinq, pas forcément équilibrées) et la fonction de chacune. Ne répétez pas ce que l’auteur « dit » : expliquez ce qu’il « fait ».`, ``]
        ]},
        { key: `<b>Pièges</b> : établir la thèse à partir du seul début ou de la seule fin du texte ; confondre le thème et la thèse ; confondre la thèse et ses enjeux.` }
      ]
    },
    {
      id: `rediger-intro`,
      partie: `L’explication de texte`,
      titre: `Étape 4 · Rédiger l’introduction`,
      resume: `Cinq temps : thème, problème, thèse, enjeux, plan. 15 minutes.`,
      blocs: [
        { formula: [
          [`Thème`, `[Auteur] propose dans cet extrait de <i>[Œuvre]</i> une réflexion à propos de… / Ce texte a pour thème…, et plus précisément…`],
          [`Problème`, `Le problème qui se pose est le suivant : … ? (forme interrogative)`],
          [`Thèse`, `Dans ce texte, [Auteur] défend la thèse selon laquelle… (une phrase complète)`],
          [`Enjeux`, `Cette thèse a un enjeu politique / moral / culturel / existentiel / épistémologique : …`],
          [`Plan`, `Afin d’établir cette thèse, l’auteur entreprend, dans un premier temps (l. 1 à …), de… Dans un second temps (l. … à …), il…`]
        ]},
        { p: `Le plan correspond à la <b>structure du texte</b>.` }
      ]
    },
    {
      id: `parties`,
      partie: `L’explication de texte`,
      titre: `Étape 5 · Rédiger les parties`,
      resume: `Une partie par étape du texte, ligne à ligne. 1 h 40.`,
      blocs: [
        { p: `Chaque partie correspond à une étape du texte : sautez des lignes entre elles et commencez par un alinéa. On peut expliquer une unité de sens qui n’est pas forcément une phrase.` },
        { steps: [
          [`1`, `Introduire la partie`, `Une vue d’ensemble : formulez l’idée générale défendue dans l’étape.`, `Dans cette première étape, l’auteur énonce sa thèse : …`],
          [`2`, `Expliquer la partie`, `Reformulez le sens de chaque unité, énoncez sa fonction et son lien avec les autres étapes, analysez les concepts (entre guillemets, avec la ligne). Justifiez par un argument et un exemple. Vous pouvez soulever une objection sur un point précis.`, `Le concept de… (l. …) signifie… En effet… Mais est-ce si évident ?`],
          [`3`, `Conclure la partie`, `Résumez en une phrase l’intérêt et la fonction de l’étape. La transition peut prendre la forme d’une question : de compréhension du texte, ou une objection.`, `[Auteur] a mis en valeur… Quel rôle donne-t-il alors à… ?`]
        ]},
        { ul: [
          `Repérez le <b>type de raisonnement</b> employé et reformulez-le.`,
          `Expliquez les métaphores et les figures de style.`,
          `Formulez explicitement les concepts et les thèses implicites du texte.`,
          `Citez les expressions qui demandent une explication importante.`,
          `D’autres références philosophiques peuvent appuyer ce que dit l’auteur.`
        ]},
        { key: `<b>Pièges</b> : se répéter ; ne pas distinguer de parties ; recopier chaque phrase avant de l’expliquer ; commencer toutes ses phrases par « L’auteur dit que… » ; en rester à la paraphrase.` }
      ]
    },
    {
      id: `conclusion-texte`,
      partie: `L’explication de texte`,
      titre: `Étape 6 · Rédiger la conclusion`,
      resume: `Elle répond à l’introduction. Une dizaine de lignes, 10 minutes.`,
      blocs: [
        { formula: [
          [`Récapituler`, `Dans cet extrait, [Auteur] a commencé par affirmer que… pour soutenir ensuite que… et enfin démontrer que… (sans préciser les lignes)`],
          [`Thèse`, `Ainsi, pour l’auteur, il est clair que…`],
          [`Intérêt`, `Cette thèse a des implications politiques / morales / métaphysiques / épistémologiques / culturelles : …`]
        ]},
        { p: `Pour montrer l’intérêt philosophique, soulignez l’originalité d’un des enjeux dégagés en introduction.` },
        { key: `<b>Pièges</b> : poser une question qui conduirait au hors-sujet ; introduire un nouvel auteur.` },
        { h: `Étape 7 · Se relire` },
        { p: `Corrigez la rédaction, vérifiez que l’explication suit bien le texte, et soulignez les titres d’œuvres.` }
      ]
    }
  ]
};

/* ───────────── REPÈRES ───────────── */
PHILO.reperes = [
  { t: `Absolu / Relatif`, d: `<b>Absolu</b> : ne dépend d’aucune condition extérieure pour exister ou être vrai. <b>Relatif</b> : dépend d’un terme de référence, d’un contexte ou d’une relation.` },
  { t: `Abstrait / Concret`, d: `<b>Abstrait</b> : isolé par la pensée (une idée, un concept universel). <b>Concret</b> : appartient au monde sensible, observable.` },
  { t: `En acte / En puissance`, d: `<b>En puissance</b> : ce qui a le potentiel de se réaliser (la graine par rapport à l’arbre). <b>En acte</b> : ce qui existe réellement, ce qui a été pleinement accompli.` },
  { t: `Analyse / Synthèse`, d: `<b>Analyse</b> : décomposer un tout complexe en éléments simples. <b>Synthèse</b> : recomposer un tout cohérent à partir d’éléments séparés.` },
  { t: `Concept / Image / Métaphore`, d: `<b>Concept</b> : représentation intellectuelle abstraite et générale. <b>Image</b> : représentation sensible concrète. <b>Métaphore</b> : transfert analogique de sens d’un domaine à un autre.` },
  { t: `Contingent / Nécessaire`, d: `<b>Contingent</b> : ce qui peut ne pas être ou être autrement qu’il est. <b>Nécessaire</b> : ce qui ne peut pas ne pas être ou être autrement qu’il est.` },
  { t: `Croire / Savoir`, d: `<b>Croire</b> : adhérer à une idée sans qu’elle fasse l’objet d’une démonstration. <b>Savoir</b> : saisir des connaissances rigoureuses reposant sur une démonstration et/ou une expérimentation.` },
  { t: `Essentiel / Accidentel`, d: `<b>Essentiel</b> : relève de l’essence, de la définition d’une chose ; ses qualités permanentes et nécessaires, qui ne peuvent lui être enlevées. <b>Accidentel</b> : peut être modifié ou supprimé sans changer l’essence de la chose.` },
  { t: `Exemple / Preuve`, d: `<b>Exemple</b> : illustre par un cas particulier, sans démontrer. <b>Preuve</b> : valide logiquement ou empiriquement la vérité d’une thèse.` },
  { t: `Expliquer / Comprendre`, d: `<b>Expliquer</b> : rattacher un phénomène à ses causes (sciences de la nature). <b>Comprendre</b> : saisir le sens, les intentions, les fins d’une action (sciences humaines).` },
  { t: `En fait / En droit`, d: `<b>En fait</b> : ce qui est constaté dans la réalité. <b>En droit</b> : ce qui est légitime, juste ou prescrit par une norme.` },
  { t: `Formel / Matériel`, d: `<b>Formel</b> : la structure logique, les règles, sans égard au contenu. <b>Matériel</b> : le contenu concret, les données sensibles ou factuelles.` },
  { t: `Genre / Espèce / Individu`, d: `<b>Genre</b> : classe générale regroupant des espèces. <b>Espèce</b> : sous-classe aux caractères communs. <b>Individu</b> : l’être singulier, indivisible.` },
  { t: `Hypothèse / Conséquence / Conclusion`, d: `<b>Hypothèse</b> : posée provisoirement pour en tirer les effets. <b>Conséquence</b> : ce qui découle des prémisses. <b>Conclusion</b> : le résultat final d’une démonstration.` },
  { t: `Idéal / Réel`, d: `<b>Idéal</b> : n’existe que dans la pensée, comme perfection ou norme visée. <b>Réel</b> : existe effectivement dans le monde.` },
  { t: `Identité / Égalité / Différence`, d: `<b>Identité</b> : rapport d’une chose à elle-même (A = A). <b>Égalité</b> : équivalence de deux grandeurs ou droits distincts selon une mesure commune. <b>Différence</b> : divergence de nature ou de qualité.` },
  { t: `Impossible / Possible`, d: `<b>Impossible</b> : implique une contradiction logique ou une incompatibilité matérielle. <b>Possible</b> : ne contredit aucune loi logique ou naturelle.` },
  { t: `Intuitif / Discursif`, d: `<b>Intuitif</b> : connaissance immédiate, saisie d’un seul regard de l’esprit. <b>Discursif</b> : procède par étapes et raisonnements successifs, par le langage.` },
  { t: `Légal / Légitime`, d: `<b>Légal</b> : conforme aux lois en vigueur dans un État. <b>Légitime</b> : conforme à la justice morale, à l’équité, au droit naturel.` },
  { t: `Médiat / Immédiat`, d: `<b>Immédiat</b> : accessible directement, sans intermédiaire. <b>Médiat</b> : accessible par un intermédiaire, un médiateur qui fait le lien (ex. : la conscience de soi passe par l’empreinte que nous laissons dans le monde).` },
  { t: `Objectif / Subjectif / Intersubjectif`, d: `<b>Objectif</b> : ne dépend que de l’objet, tout le monde peut s’accorder ; le domaine du savoir. <b>Subjectif</b> : dépend du sujet qui juge, varie d’une personne à l’autre ; le domaine de la croyance. <b>Intersubjectif</b> : fait l’objet d’un accord entre plusieurs consciences.` },
  { t: `Obligation / Contrainte`, d: `<b>Contrainte</b> : force extérieure qui prive du libre arbitre. <b>Obligation</b> : devoir moral ou juridique reconnu par la raison, qui laisse la liberté de désobéir.` },
  { t: `Origine / Fondement`, d: `<b>Origine</b> : commencement dans le temps, historique ou empirique. <b>Fondement</b> : justification rationnelle, principe de validité en droit.` },
  { t: `Persuader / Convaincre`, d: `<b>Persuader</b> : s’adresser aux émotions et à l’imagination. <b>Convaincre</b> : utiliser des raisonnements et des arguments universels.` },
  { t: `Principe / Cause / Fin`, d: `<b>Principe</b> : point de départ théorique, loi première. <b>Cause</b> : ce qui produit un effet. <b>Fin</b> : le but visé, la raison d’être.` },
  { t: `Public / Privé`, d: `<b>Public</b> : la communauté des citoyens, l’État, le bien commun. <b>Privé</b> : l’intimité, la vie personnelle et familiale, les intérêts particuliers.` },
  { t: `Ressemblance / Analogie`, d: `<b>Ressemblance</b> : rapport de similarité entre deux choses pas tout à fait identiques, que l’on peut comparer. <b>Analogie</b> : égalité de rapports entre quatre termes pris deux à deux (A/B = C/D) ; elle rapproche des choses éloignées (ex. : l’iceberg de Freud).` },
  { t: `Théorie / Pratique`, d: `<b>Théorie</b> : spéculation visant la connaissance désintéressée. <b>Pratique</b> : action visant à transformer le réel ou à se conduire moralement.` },
  { t: `Transcendant / Immanent`, d: `<b>Transcendant</b> : dépasse le monde, se situe au-delà (le Dieu créateur de Descartes). <b>Immanent</b> : réside à l’intérieur du monde (le Dieu-Nature de Spinoza : <i>Deus sive Natura</i>).` },
  { t: `Universel / Général / Particulier / Singulier`, d: `<b>Universel</b> : vaut pour tous, sans exception. <b>Général</b> : vaut dans la majorité des cas, avec des exceptions. <b>Particulier</b> : vaut pour quelques cas. <b>Singulier</b> : vaut pour un seul cas.` },
  { t: `Vrai / Probable / Certain`, d: `<b>Vrai</b> : conformité d’un jugement avec le réel ou la logique. <b>Probable</b> : assez d’apparence de vérité pour une adhésion raisonnable, sans certitude. <b>Certain</b> : assurance inébranlable devant une vérité démontrée.` }
];

/* ───────────── AUTEURS ÉTUDIÉS ───────────── */
/* ch : identifiants des chapitres où l'auteur apparaît
   match : nom tel qu'il apparaît dans la liste officielle du programme */
PHILO.auteurs = [
  { nom: `Socrate`, dates: `-470 / -399`, ch: [`philosophie`, `conscience`], match: `Socrate`,
    oeuvres: `N’a rien écrit — connu par Platon`,
    these: `La sagesse commence par la reconnaissance de son ignorance ; la maïeutique fait « accoucher » les esprits.`,
    cite: `Je sais que je ne sais rien.` },
  { nom: `Platon`, dates: `-428 / -348`, ch: [`philosophie`, `liberte`], match: `Platon`,
    oeuvres: `<i>Apologie de Socrate</i>, <i>Gorgias</i>`,
    these: `Rapporte et défend le procès de Socrate. Contre Calliclès : la licence rend esclave de ses désirs.`,
    cite: `Celui qui multiplie ses désirs est un tonneau percé.` },
  { nom: `René Descartes`, dates: `1596 – 1650`, ch: [`conscience`, `liberte`], match: `Descartes`,
    oeuvres: `<i>Discours de la méthode</i> (1637), <i>Méditations métaphysiques</i> (1641)`,
    these: `Le doute mène au cogito : le sujet est une chose qui pense, transparente à elle-même, dotée d’une volonté infinie.`,
    cite: `Je pense, donc je suis.` },
  { nom: `Auguste Comte`, dates: `1798 – 1857`, ch: [`conscience`], match: `Comte`,
    oeuvres: `<i>Cours de philosophie positive</i> (1830-1842)`,
    these: `L’introspection est une illusion : l’esprit ne peut pas s’observer lui-même.`,
    cite: `L’individu pensant ne saurait se partager en deux.` },
  { nom: `David Hume`, dates: `1711 – 1776`, ch: [`conscience`], match: `Hume`,
    oeuvres: `<i>Traité de la nature humaine</i> (1739-1740)`,
    these: `Le moi substantiel est une fiction : il n’y a qu’un flux de perceptions.`,
    cite: `L’esprit est une sorte de théâtre.` },
  { nom: `G.W.F. Hegel`, dates: `1770 – 1831`, ch: [`conscience`], match: `Hegel`,
    oeuvres: `<i>Phénoménologie de l’esprit</i> (1807), <i>Esthétique</i>`,
    these: `L’homme est « pour soi » : il prend conscience de soi en agissant sur le monde et par la reconnaissance d’autrui (maître et esclave).`,
    cite: `C’est seulement par le risque de sa vie qu’on conserve la liberté.` },
  { nom: `John Locke`, dates: `1632 – 1704`, ch: [`conscience`], match: `Locke`,
    oeuvres: `<i>Essai sur l’entendement humain</i> (1689)`,
    these: `L’identité personnelle est assurée par la mémoire.`,
    cite: `Suffit-il d’être conscient pour être soi-même ?` },
  { nom: `Henri Bergson`, dates: `1859 – 1941`, ch: [`conscience`], match: `Bergson`,
    oeuvres: `<i>L’Énergie spirituelle</i> (1919), « La conscience et la vie » (1911)`,
    these: `La conscience relie le passé et l’avenir : elle n’est pas déterminée par le passé, elle choisit et crée.`,
    cite: `Conscience est synonyme de choix.` },
  { nom: `Épictète`, dates: `vers 50 – vers 130`, ch: [`conscience`, `liberte`], match: `Épictète`,
    oeuvres: `<i>Manuel</i>`,
    these: `Philosophe stoïcien : ce sont nos représentations, et non les choses, qui nous troublent. La liberté intérieure : distinguer ce qui dépend de nous de ce qui n’en dépend pas.`,
    cite: `Ce ne sont pas les évènements qui nous troublent, mais l’idée que nous nous faisons des évènements.` },
  { nom: `Sigmund Freud`, dates: `1856 – 1939`, ch: [`conscience`, `liberte`], match: `Freud`,
    oeuvres: `<i>L’Interprétation du rêve</i> (1900), <i>Métapsychologie</i> (1915), <i>Le Moi et le Ça</i> (1923)`,
    these: `L’essentiel de la vie psychique est inconscient ; le sujet n’est pas transparent à lui-même.`,
    cite: `Le moi n’est pas maître dans sa propre maison.` },
  { nom: `G.W. Leibniz`, dates: `1646 – 1716`, ch: [`conscience`], match: `Leibniz`,
    oeuvres: `<i>Nouveaux Essais sur l’entendement humain</i> (1704)`,
    these: `Les petites perceptions : une infinité d’impressions inconscientes sous la conscience.`,
    cite: `Le bruit des vagues est fait de mille petits bruits imperceptibles.` },
  { nom: `Karl Popper`, dates: `1902 – 1994`, ch: [`conscience`], match: `Popper`,
    oeuvres: `<i>La Logique de la découverte scientifique</i> (1934), <i>Conjectures et réfutations</i> (1963)`,
    these: `Une théorie n’est scientifique que si elle est réfutable : la psychanalyse ne l’est pas.`,
    cite: `Le critère de scientificité, c’est la falsifiabilité.` },
  { nom: `Baruch Spinoza`, dates: `1632 – 1677`, ch: [`liberte`], match: `Spinoza`,
    oeuvres: `<i>Éthique</i> (1677), <i>Lettre à Schuller</i> (1674)`,
    these: `Le libre arbitre est une illusion ; être libre, c’est comprendre la nécessité.`,
    cite: `Les hommes se croient libres parce qu’ils ignorent les causes qui les déterminent.` },
  { nom: `Jean-Paul Sartre`, dates: `1905 – 1980`, ch: [`conscience`, `liberte`], match: `Sartre`,
    oeuvres: `<i>L’Être et le Néant</i> (1943), <i>L’existentialisme est un humanisme</i> (1946), <i>Cahiers pour une morale</i> (1948)`,
    these: `L’existence précède l’essence : l’homme est condamné à être libre, sans excuse.`,
    cite: `L’homme est condamné à être libre.` },
  { nom: `Karl Marx`, dates: `1818 – 1883`, ch: [`liberte`], match: `Marx`,
    oeuvres: `Cité en cours comme conception déterministe`,
    these: `Le milieu social détermine la conscience des hommes.`,
    cite: `Ce n’est pas la conscience des hommes qui détermine leur être, c’est inversement leur être social qui détermine leur conscience.` },
  { nom: `Pierre Bourdieu`, dates: `1930 – 2002`, ch: [`liberte`], match: `Bourdieu`,
    oeuvres: `<i>La Distinction. Critique sociale du jugement</i> (1979)`,
    these: `L’habitus : des dispositions durables, incorporées par la socialisation, orientent nos manières de penser, de sentir et d’agir.`,
    cite: `L’habitus est acquis, durable et générateur.` },
  { nom: `Épicure`, dates: `-341 / -270`, ch: [`liberte`], match: `Épicure`,
    oeuvres: `<i>Lettre à Ménécée</i>`,
    these: `La liberté passe par la modération des désirs : viser l’aponie et l’ataraxie.`,
    cite: `Distinguer les désirs naturels et nécessaires des autres.` },
  { nom: `Emmanuel Kant`, dates: `1724 – 1804`, ch: [`liberte`], match: `Kant`,
    oeuvres: `<i>Critique de la raison pure</i>, <i>Critique de la raison pratique</i>`,
    these: `Indémontrable dans la nature, la liberté est un postulat nécessaire de la morale.`,
    cite: `Tu dois, donc tu peux.` }
];

/* ───────────── PROGRAMME OFFICIEL ───────────── */
PHILO.programme = {
  perspectives: [
    { nom: `L’existence humaine et la culture`, notions: [`La conscience`, `L’inconscient`, `Le temps`, `Le langage`, `L’art`, `Le travail`, `La technique`, `La religion`] },
    { nom: `La morale et la politique`, notions: [`La liberté`, `Le devoir`, `Le bonheur`, `La justice`, `L’État`] },
    { nom: `La connaissance`, notions: [`La vérité`, `La raison`, `La science`, `La nature`] }
  ],
  auteurs: [
    { periode: `Antiquité et Moyen Âge`, noms: [`Les présocratiques`, `Platon`, `Aristote`, `Zhuangzi`, `Épicure`, `Cicéron`, `Lucrèce`, `Sénèque`, `Épictète`, `Marc Aurèle`, `Nāgārjuna`, `Sextus Empiricus`, `Plotin`, `Augustin`, `Avicenne`, `Anselme`, `Averroès`, `Maïmonide`, `Thomas d’Aquin`, `Guillaume d’Ockham`] },
    { periode: `Époque moderne`, noms: [`N. Machiavel`, `M. de Montaigne`, `F. Bacon`, `T. Hobbes`, `R. Descartes`, `B. Pascal`, `J. Locke`, `B. Spinoza`, `N. Malebranche`, `G. W. Leibniz`, `G. Vico`, `G. Berkeley`, `Montesquieu`, `D. Hume`, `J.-J. Rousseau`, `D. Diderot`, `É. de Condillac`, `A. Smith`, `E. Kant`, `J. Bentham`] },
    { periode: `Époque contemporaine`, noms: [`G.W.F. Hegel`, `A. Schopenhauer`, `A. Comte`, `A.-A. Cournot`, `L. Feuerbach`, `A. de Tocqueville`, `J.-S. Mill`, `S. Kierkegaard`, `K. Marx`, `F. Engels`, `W. James`, `F. Nietzsche`, `S. Freud`, `É. Durkheim`, `H. Bergson`, `E. Husserl`, `M. Weber`, `Alain`, `M. Mauss`, `B. Russell`, `K. Jaspers`, `G. Bachelard`, `M. Heidegger`, `L. Wittgenstein`, `W. Benjamin`, `K. Popper`, `V. Jankélévitch`, `H. Jonas`, `R. Aron`, `J.-P. Sartre`, `H. Arendt`, `E. Levinas`, `S. de Beauvoir`, `C. Lévi-Strauss`, `M. Merleau-Ponty`, `S. Weil`, `J. Hersch`, `P. Ricœur`, `E. Anscombe`, `I. Murdoch`, `J. Rawls`, `G. Simondon`, `M. Foucault`, `H. Putnam`] }
  ]
};
