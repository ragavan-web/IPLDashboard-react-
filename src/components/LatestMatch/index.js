// Write your code here
import './index.css'

const LatestMatch = props => {
  const {matchDetails} = props
  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    manOfTheMatch,
    umpires,
    first_innings,
    second_innings,
    matchStatus,
  } = matchDetails

  return (
    <div className="latest-match-container">
      <div>
        <p>{competingTeam}</p>
        <p>{date}</p>
        <p>{venue}</p>
        <p>{result}</p>
      </div>

      <img
        src={competingTeamLogo}
        alt={`latest match ${competingTeam}`}
        className="latest-match-logo"
      />

      <div>
        <p>First Innings</p>
        <p>{first_innings}</p>
        <p>Second Innings</p>
        <p>{second_innings}</p>
        <p>Man Of The Match</p>
        <p>{manOfTheMatch}</p>
        <p>Umpires</p>
        <p>{umpires}</p>
        <p>{matchStatus}</p>
      </div>
    </div>
  )
}

export default LatestMatch
