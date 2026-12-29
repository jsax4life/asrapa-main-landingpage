import { PRIVACY_CONTACT, type PrivacyContent } from "./privacyContent";

// Règlement de « La Janviose », à faire relire avant l'ouverture. Les règles sont celles du serveur (docs/JANVIOSE.md).

export const janvioseFr: PrivacyContent = {
  lang: "fr",
  path: "/janviose",
  otherPath: "/janviose-rules",
  otherLabel: "English version",
  homeLabel: "Retour à l'accueil",
  eyebrow: "La Janviose",
  title: "Règlement de La Janviose",
  updated: "Parrainage par les Vibes",
  intro:
    "Invitez 10 amis avec vos Vibes et gagnez 1 mois offert. Les 1 000 premiers parrains gagnent. La participation est gratuite, sans achat et sans tirage au sort.",
  contactLabel: "Une question",
  sections: [
    {
      id: "organisateur",
      title: "1. Qui organise",
      paragraphs: [
        "La Janviose est organisée par SATCHAPROD SARL U, éditeur d'AsraPa, dont le siège est à Abidjan, commune de Bingerville, Côte d'Ivoire (registre du commerce : CI-ABJ-03-2026-B13-12268). Google n'organise pas cette opération et n'en est pas partenaire.",
      ],
    },
    {
      id: "dates",
      title: "2. Dates",
      paragraphs: [
        "Les dates de début et de fin sont affichées dans l'application : Paramètres, puis La Janviose. L'opération s'arrête plus tôt pour les mois offerts dès que les 1 000 sont gagnés, et pour les gigaoctets dès que les 10 000 Go sont accordés.",
      ],
    },
    {
      id: "participer",
      title: "3. Qui peut participer",
      items: [
        "Toute personne de 16 ans ou plus, avec un compte AsraPa et l'application Android.",
        "Le parrain doit accepter ce règlement et publier au moins une Vibe.",
        "L'ami invité doit être nouveau sur AsraPa et avoir un numéro de téléphone tchadien.",
      ],
    },
    {
      id: "validation",
      title: "4. Quand un ami est validé",
      paragraphs: ["Un ami compte une seule fois, quand les trois étapes sont faites :"],
      items: [
        "il installe AsraPa avec le lien du parrain et crée son compte pendant l'opération (le lien doit servir dans les 7 jours qui suivent la création du compte) ;",
        "il vérifie son numéro de téléphone avec le code reçu ;",
        "il aime, commente ou partage une Vibe de son parrain.",
      ],
    },
    {
      id: "parrain",
      title: "5. Ce que gagne le parrain",
      paragraphs: [
        "Au 10e ami validé, le parrain gagne 1 mois d'abonnement : la formule Jeunes s'il a moins de 26 ans, la formule Premium à partir de 26 ans. Une seule récompense par personne. L'ordre des validations enregistrées par AsraPa décide des 1 000 gagnants.",
        "Tant que l'application est gratuite pour tous, le mois est gardé en réserve. Il commence tout seul quand l'abonnement devient obligatoire, ou à la fin de l'abonnement déjà en cours. Il n'y a aucun code à taper. Il ne se renouvelle pas et ne donne lieu à aucun paiement.",
        "Le mois offert ne peut être ni vendu, ni échangé, ni remplacé par de l'argent.",
      ],
    },
    {
      id: "moov",
      title: "6. Ce que reçoit l'ami",
      paragraphs: [
        "Chaque ami validé avec un numéro Moov Africa Tchad peut recevoir 1 Go d'Internet, valable 24 heures, s'il accepte que son numéro soit donné à Moov Africa. Le gigaoctet est envoyé par Moov Africa, dans la limite de 10 000 Go. Sans cet accord, ou avec un autre opérateur, l'ami est validé de la même façon, mais ne reçoit pas de gigaoctet.",
      ],
    },
    {
      id: "fraude",
      title: "7. Ce qui est interdit",
      items: [
        "s'inviter soi-même, créer plusieurs comptes ou utiliser plusieurs fois le même téléphone ou le même numéro ;",
        "acheter des amis, utiliser des robots ou envoyer des messages en masse ;",
        "publier une Vibe contraire aux règles d'AsraPa.",
      ],
      paragraphs: [
        "En cas de doute sérieux, AsraPa peut suspendre une participation après une vérification. La personne peut demander des explications et contester à l'adresse ci-dessus.",
      ],
    },
    {
      id: "notes",
      title: "8. Notes et avis",
      paragraphs: [
        "Aucune récompense ne dépend d'une note ou d'un avis sur Google Play. Donnez votre avis seulement si vous en avez envie, et dites ce que vous pensez.",
      ],
    },
    {
      id: "donnees",
      title: "9. Vos données",
      paragraphs: [
        "Pour La Janviose, AsraPa enregistre le numéro vérifié, une empreinte de l'installation du téléphone et l'adresse Internet, pour empêcher les doubles participations. Le numéro n'est donné à Moov Africa qu'avec votre accord, et seulement pour l'envoi du gigaoctet. AsraPa efface le numéro enregistré pour La Janviose 60 jours après la fin de l'opération, ou dès que le compte est supprimé. Une empreinte de ce numéro est gardée, sans le numéro lui-même, pour ne pas compter deux fois la même personne.",
        `Pour vos droits, lisez la politique de confidentialité : asrapa.com/confidentialite, ou écrivez à ${PRIVACY_CONTACT}.`,
      ],
    },
    {
      id: "changements",
      title: "10. Arrêt ou changement",
      paragraphs: [
        "AsraPa peut arrêter l'opération en cas de fraude importante ou de problème technique. Les mois déjà gagnés restent acquis.",
      ],
    },
  ],
  footer: "Règlement de La Janviose",
};

export const janvioseEn: PrivacyContent = {
  lang: "en",
  path: "/janviose-rules",
  otherPath: "/janviose",
  otherLabel: "Version française",
  homeLabel: "Back to home",
  eyebrow: "La Janviose",
  title: "La Janviose rules",
  updated: "Referral through Vibes",
  intro:
    "Invite 10 friends with your Vibes and win 1 free month. The first 1,000 sponsors win. Taking part is free, with no purchase and no draw. The French version prevails.",
  contactLabel: "Any question",
  sections: [
    {
      id: "organiser",
      title: "1. Who runs it",
      paragraphs: [
        "La Janviose is run by SATCHAPROD SARL U, publisher of AsraPa, based in Abidjan, Bingerville, Côte d'Ivoire (trade register: CI-ABJ-03-2026-B13-12268). Google does not run or sponsor this offer.",
      ],
    },
    {
      id: "dates",
      title: "2. Dates",
      paragraphs: [
        "Start and end dates are shown in the app: Settings, then La Janviose. The offer ends earlier for free months once all 1,000 are won, and for data once all 10,000 GB are granted.",
      ],
    },
    {
      id: "who",
      title: "3. Who can take part",
      items: [
        "Anyone aged 16 or over with an AsraPa account and the Android app.",
        "The sponsor must accept these rules and publish at least one Vibe.",
        "The invited friend must be new to AsraPa and have a Chadian phone number.",
      ],
    },
    {
      id: "confirmed",
      title: "4. When a friend counts",
      paragraphs: ["A friend counts once, when all three steps are done:"],
      items: [
        "they install AsraPa with the sponsor's link and create their account during the offer (the link must be used within 7 days of creating the account);",
        "they verify their phone number with the code received;",
        "they like, comment on or share one of the sponsor's Vibes.",
      ],
    },
    {
      id: "sponsor",
      title: "5. What the sponsor wins",
      paragraphs: [
        "At the 10th confirmed friend, the sponsor wins a 1-month subscription: the Jeunes plan under 26, the Premium plan from 26. One reward per person. The order of confirmations recorded by AsraPa decides the 1,000 winners.",
        "While the app is free for everyone, the month is kept. It starts by itself when subscriptions become required, or when a current subscription ends. There is no code to type. It does not renew and never leads to a payment.",
        "The free month cannot be sold, exchanged or replaced by money.",
      ],
    },
    {
      id: "moov",
      title: "6. What the friend gets",
      paragraphs: [
        "Each confirmed friend with a Moov Africa Chad number can get 1 GB of data, valid for 24 hours, if they agree that their number is given to Moov Africa. Moov Africa sends the data, up to 10,000 GB in total. Without this agreement, or with another operator, the friend still counts but gets no data.",
      ],
    },
    {
      id: "fraud",
      title: "7. What is not allowed",
      items: [
        "inviting yourself, creating several accounts, or using the same phone or number more than once;",
        "buying friends, using bots or sending bulk messages;",
        "publishing a Vibe that breaks AsraPa's rules.",
      ],
      paragraphs: [
        "In case of serious doubt, AsraPa may suspend a participation after a check. The person can ask for an explanation and dispute it at the address above.",
      ],
    },
    {
      id: "reviews",
      title: "8. Ratings and reviews",
      paragraphs: [
        "No reward depends on a rating or review on Google Play. Leave one only if you want to, and say what you think.",
      ],
    },
    {
      id: "data",
      title: "9. Your data",
      paragraphs: [
        "For La Janviose, AsraPa records the verified number, a fingerprint of the app installation and the Internet address, to prevent double entries. The number is given to Moov Africa only with your agreement, and only to send the data. AsraPa erases the number recorded for La Janviose 60 days after the offer ends, or as soon as the account is deleted. A fingerprint of that number is kept, without the number itself, so the same person is not counted twice.",
        `For your rights, read the privacy policy: asrapa.com/privacy, or write to ${PRIVACY_CONTACT}.`,
      ],
    },
    {
      id: "changes",
      title: "10. Stopping or changing",
      paragraphs: [
        "AsraPa may stop the offer in case of major fraud or a technical problem. Months already won are kept.",
      ],
    },
  ],
  footer: "La Janviose rules",
};
