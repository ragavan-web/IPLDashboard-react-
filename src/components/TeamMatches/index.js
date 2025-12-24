// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'

import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import './index.css'

class TeamMatches extends Component {
  state = {
    teamData: {},
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const updatedData = {
      bannerUrl: data.team_banner_url,
      latestMatch: {
        ...data.latest_match_details,
        competingTeamLogo: data.latest_match_details.competing_team_logo,
        competingTeam: data.latest_match_details.competing_team,
        manOfTheMatch: data.latest_match_details.man_of_the_match,
        matchStatus: data.latest_match_details.match_status,
      },
      recentMatches: data.recent_matches.map(match => ({
        ...match,
        competingTeamLogo: match.competing_team_logo,
        competingTeam: match.competing_team,
        matchStatus: match.match_status,
        manOfTheMatch: match.man_of_the_match,
      })),
    }

    this.setState({teamData: updatedData, isLoading: false})
  }

  render() {
    const {teamData, isLoading} = this.state

    return isLoading ? (
      <div testid="loader">
        <Loader type="Oval" color="#ffffff" height={50} width={50} />
      </div>
    ) : (
      <div className="team-matches-container">
        <img
          src={teamData.bannerUrl}
          alt="team banner"
          className="team-banner"
        />

        <LatestMatch matchDetails={teamData.latestMatch} />

        <ul className="recent-matches-list">
          {teamData.recentMatches.map(match => (
            <MatchCard key={match.id} matchDetails={match} />
          ))}
        </ul>
      </div>
    )
  }
}

export default TeamMatches
